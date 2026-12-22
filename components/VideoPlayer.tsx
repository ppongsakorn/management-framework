"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { SeriesPlace } from "@/lib/series";
import { formatDuration, isExternal, mediaUrl, watchUrl, type ClipSize, type FrameworkVideo } from "@/lib/video";

declare global {
  interface Window {
    /** The poster button clicked before this page's script was ready (set by EARLY_CLICK in app/layout.tsx). */
    __vidWant?: Element;
  }
}

const mime = (src: string) => (/\.webm(\?|$)/i.test(src) ? "video/webm" : "video/mp4");

type Status = "loading" | "ok" | "fallback" | "error";
const ERR_TEXT: Record<number, string> = {
  2: "โหลดไฟล์วิดีโอไม่สำเร็จ ตรวจการเชื่อมต่อแล้วลองอีกครั้ง",
  3: "เบราว์เซอร์ถอดรหัสวิดีโอไม่สำเร็จ",
  4: "เบราว์เซอร์นี้เล่นไฟล์วิดีโอนี้ไม่ได้",
};

/**
 * Explainer clip of a framework, in the size for this page (16:9 desktop, 9:16 phone).
 * Until the visitor presses play it is only a poster
 * (the clip's image, or one drawn in the group colour): nothing is fetched from the
 * video host and no third-party player loads, so the page stays light and private.
 *
 * A clip in the restaurant series (`place`) links to the next episode: a chip appears in the last 25 s, when the
 * clip shows its own "ตอนหน้า" card, and an end screen offers the next episode or a replay. The link carries
 * `?play=1`, so the next page starts its clip at once; if the browser blocks playback with sound, a tap starts it.
 *
 * One press must start the clip or say why it has not started yet:
 * - until the first frame plays, a "loading" badge shows (the native controls stay usable underneath);
 * - leaving the page frees the video decoder at once (Chrome on macOS failed the next page's clip with a
 *   decode error while the old, detached player still held it);
 * - a decode error (Chrome's hardware VP9 decoder fails when data arrives slowly) downloads the whole file and
 *   plays it from memory, with progress; a network error retries once; anything else shows the reason and a retry button;
 * - only a real autoplay refusal (NotAllowedError) asks for another tap. Sound is never muted to get around it.
 */
export function VideoPlayer({ video, size, name, place, base }: { video: FrameworkVideo; size: ClipSize; name: string; place?: SeriesPlace; base?: string }) {
  const clip = video[size];
  const [playing, setPlaying] = useState(false);
  const [near, setNear] = useState(false);
  const [ended, setEnded] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [status, setStatus] = useState<Status>("loading");
  const [errCode, setErrCode] = useState(0);
  const [progress, setProgress] = useState(-1);
  const [live, setLive] = useState(false);
  const fig = useRef<HTMLElement>(null);
  const player = useRef<HTMLIFrameElement & HTMLVideoElement>(null);
  // Recovery bookkeeping (no re-render needed): retried once, fallback download, where to resume.
  const rec = useRef<{ retried: boolean; fallback: boolean; resumeAt: number; gone: boolean; blob?: string; abort?: AbortController }>({ retried: false, fallback: false, resumeAt: 0, gone: false });
  const len = formatDuration(clip.durationSec);
  const { source } = clip;
  const src = source.kind === "file" ? mediaUrl(source.src) : "";
  const poster = clip.poster ? mediaUrl(clip.poster) : undefined;
  // Subtitles from another site need CORS there, so the player asks for it only in that case.
  const cors = source.kind === "file" && !!clip.captions?.length && [source.src, ...clip.captions.map((c) => c.src)].some(isExternal);

  // The play button is replaced by the player; keep keyboard focus on it.
  useEffect(() => {
    if (playing) player.current?.focus();
  }, [playing]);

  // The button works from here on; a click that came before (EARLY_CLICK) starts the clip now.
  useEffect(() => {
    setLive(true);
    const want = window.__vidWant;
    if (want && fig.current?.contains(want)) {
      window.__vidWant = undefined;
      setPlaying(true);
    }
  }, []);

  // Arrived from the previous episode's "next" link: start this clip and bring it into view.
  useEffect(() => {
    if (source.kind !== "file" || !/[?&]play=1\b/.test(window.location.search)) return;
    setPlaying(true);
    fig.current?.scrollIntoView({ block: "center" });
    // Drop the flag so a shared or reloaded link does not start the clip on its own.
    const u = new URL(window.location.href);
    u.searchParams.delete("play");
    window.history.replaceState(window.history.state, "", u.pathname + u.search + u.hash);
  }, [source.kind]);

  // Free the decoder when the player goes away (next episode, leaving the page), before the next clip asks for one.
  // A layout effect, so this runs in the same commit that mounts the next page's player, ahead of its loading.
  useLayoutEffect(() => {
    const v = player.current;
    if (!playing || source.kind !== "file" || !v) return;
    const s = v.querySelector("source");
    if (s && !s.getAttribute("src")) { s.setAttribute("src", src); v.load(); } // dev Strict Mode re-runs this effect
    const r = rec.current;
    r.gone = false;
    return () => {
      r.gone = true; // emptying the player below fires error events that are not the visitor's problem
      r.abort?.abort();
      v.pause();
      v.removeAttribute("src");
      s?.removeAttribute("src");
      v.load();
      if (r.blob) { URL.revokeObjectURL(r.blob); r.blob = undefined; }
    };
  }, [playing, source.kind, src]);

  const start = (v: HTMLVideoElement) =>
    v.play().catch((e: unknown) => {
      // Only a refusal by the browser's autoplay rule needs another tap; AbortError just means a newer load/pause won.
      if (e instanceof DOMException && e.name === "NotAllowedError") setBlocked(true);
    });

  // Chrome's hardware decoder can fail on a slowly arriving stream; the same bytes play once they are all here.
  const downloadAndPlay = async (v: HTMLVideoElement) => {
    const r = rec.current;
    r.fallback = true;
    r.resumeAt = v.currentTime;
    setStatus("fallback");
    setProgress(0);
    const ac = new AbortController();
    r.abort = ac;
    try {
      const res = await fetch(src, { signal: ac.signal });
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
      const total = Number(res.headers.get("content-length")) || 0;
      const reader = res.body.getReader();
      const parts: BlobPart[] = [];
      let got = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        parts.push(value);
        got += value.byteLength;
        if (total) setProgress(Math.min(99, Math.floor((got / total) * 100)));
      }
      r.blob = URL.createObjectURL(new Blob(parts, { type: mime(src) }));
      setStatus("loading");
      setProgress(-1);
      v.src = r.blob; // the src attribute wins over <source>; autoplay and onLoadedData start it
    } catch (e) {
      if (ac.signal.aborted) return;
      setErrCode(2);
      setStatus("error");
    }
  };

  const onError = (v: HTMLVideoElement, code: number) => {
    const r = rec.current;
    if (r.gone) return;
    if (code === 3 && !r.fallback) return void downloadAndPlay(v);
    if (code === 2 && !r.retried) {
      r.retried = true;
      r.resumeAt = v.currentTime;
      v.load();
      return;
    }
    setErrCode(code);
    setStatus("error");
  };

  const retry = () => {
    const v = player.current;
    if (!v) return;
    const r = rec.current;
    r.retried = false;
    r.fallback = false;
    setStatus("loading");
    setErrCode(0);
    if (r.blob) { URL.revokeObjectURL(r.blob); r.blob = undefined; }
    v.removeAttribute("src");
    v.load();
    start(v); // inside the click, so the browser counts it as the visitor's own play
  };

  const next = place?.next;
  const nextHref = next && base ? `${base}${next.slug}/${next.soon ? "" : "?play=1"}` : undefined;
  const nextLabel = next ? `ตอนที่ ${next.n}: ${next.name}${next.soon ? " · เร็ว ๆ นี้" : ""}` : "";
  const replay = () => { const v = player.current; if (!v) return; setEnded(false); v.currentTime = 0; start(v); };

  return (
    <figure ref={fig} className={`vid${clip.aspect === "9:16" ? " vid-tall" : ""}`}>
      <div className="vid-frame">
        {!playing ? (
          <button
            type="button"
            className="vid-facade"
            data-live={live || undefined}
            onClick={() => { window.__vidWant = undefined; setPlaying(true); }}
            aria-label={`เล่นคลิปอธิบาย ${name} ยาว ${len} นาที`}
          >
            {poster ? (
              <img src={poster} alt="" loading="lazy" decoding="async" />
            ) : (
              <span className="vid-name" aria-hidden="true">
                {name}
              </span>
            )}
            <span className="vid-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="30" height="30">
                <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
              </svg>
            </span>
            <span className="vid-len" aria-hidden="true">
              {len}
            </span>
          </button>
        ) : source.kind === "youtube" ? (
          <iframe
            ref={player}
            src={`https://www.youtube-nocookie.com/embed/${source.id}?autoplay=1&rel=0&playsinline=1&cc_load_policy=1&cc_lang_pref=${video.lang}&hl=${video.lang}`}
            title={clip.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <video
            ref={player}
            controls
            autoPlay
            playsInline
            preload="metadata"
            poster={poster}
            crossOrigin={cors ? "anonymous" : undefined}
            onPlay={() => { setBlocked(false); setEnded(false); }}
            onPlaying={() => setStatus("ok")}
            onPause={() => setStatus((s) => (s === "loading" ? "ok" : s))}
            onTimeUpdate={(e) => { const v = e.currentTarget; setNear(v.duration > 0 && v.currentTime >= v.duration - 25); }}
            onEnded={() => setEnded(true)}
            onLoadedMetadata={(e) => { const r = rec.current; if (r.resumeAt > 0) { e.currentTarget.currentTime = r.resumeAt; r.resumeAt = 0; } }}
            onLoadedData={(e) => { const v = e.currentTarget; if (v.paused && !v.ended) start(v); }}
            onError={(e) => { const v = e.currentTarget; if (v.error) onError(v, v.error.code); }}
          >
            {/* A failed fetch of the only source leaves video.error empty and fires here instead. */}
            <source src={src} type={mime(src)} onError={(e) => { const v = e.currentTarget.parentElement as HTMLVideoElement | null; if (v && !v.getAttribute("src")) onError(v, 2); }} />
            {clip.captions?.map((c, i) => (
              <track key={c.src} kind="subtitles" src={mediaUrl(c.src)} srcLang={c.lang} label={c.label} default={i === 0} />
            ))}
          </video>
        )}
        {playing && source.kind === "file" && !blocked && !ended && (status === "loading" || status === "fallback") && (
          <div className="vid-wait" role="status">
            <span className="vid-spin" aria-hidden="true" />
            {status === "fallback" ? `กำลังโหลดคลิปทั้งไฟล์ ${Math.max(progress, 0)}%` : "กำลังโหลดคลิป…"}
          </div>
        )}
        {playing && source.kind === "file" && status === "error" && !ended && (
          <div className="vid-err" role="alert">
            <p>เล่นคลิปไม่สำเร็จ: {ERR_TEXT[errCode] ?? "เกิดข้อผิดพลาดกับไฟล์วิดีโอ"}</p>
            <button type="button" onClick={retry}>
              ↻ ลองอีกครั้ง
            </button>
          </div>
        )}
        {playing && source.kind === "file" && blocked && !ended && status !== "error" && (
          <button type="button" className="vid-tap" onClick={() => { const v = player.current; if (v) v.play().then(() => setBlocked(false), () => {}); }}>
            <span className="vid-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="30" height="30">
                <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
              </svg>
            </span>
            <span className="vid-tap-t">แตะเพื่อเล่น {name}</span>
            <span className="vid-tap-s">เบราว์เซอร์นี้ให้เริ่มคลิปที่มีเสียงได้เมื่อแตะเองเท่านั้น</span>
          </button>
        )}
        {playing && nextHref && near && !ended && (
          <Link href={nextHref} className="vid-next">
            <span>ตอนหน้า</span> {next!.name} ▶
          </Link>
        )}
        {playing && ended && (
          <div className="vid-end" role="group" aria-label="จบคลิป">
            {place && <p className="vid-end-ep">จบตอนที่ {place.n}</p>}
            {nextHref && (
              <Link href={nextHref} className="vid-end-next">
                {next!.soon ? "ดู framework ตอนถัดไป" : "▶ ดูตอนต่อไป"}
                <b>{nextLabel}</b>
              </Link>
            )}
            <button type="button" className="vid-end-again" onClick={replay}>
              ↺ ดูอีกครั้ง
            </button>
          </div>
        )}
      </div>
      <figcaption className="vid-cap">
        <b>{clip.title}</b>
        {source.kind === "youtube" && (
          <span>
            <a href={watchUrl(clip)} target="_blank" rel="noopener noreferrer">
              เปิดใน YouTube
            </a>
          </span>
        )}
        {video.note && <span>{video.note}</span>}
      </figcaption>
    </figure>
  );
}
