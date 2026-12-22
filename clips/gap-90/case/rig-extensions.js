/* Load after rig-reference.js. Add only the EP08 headband/moustache identity markers.
   For all characters without these features, personSVG returns the original string unchanged. */
(() => {
 const R=window.RIG, original=R.personSVG;
 R.personSVG=(k,o)=>{
  let svg=original(k,o);
  if(o.hat==='band') svg=svg.replace('<ellipse cx="-17"', '<rect x="-47" y="-354" width="94" height="15" rx="4" fill="'+(o.hatColor||'#E5402F')+'"/><ellipse cx="-17"');
  if(o.stache) svg=svg.replace('<path class="'+k+'-m"', '<path d="M-20 -299 Q-10 -310 0 -302 Q10 -310 20 -299 Q10 -293 0 -297 Q-10 -293 -20 -299 Z" fill="'+(o.hairColor||'#2A2A33')+'"/><path class="'+k+'-m"');
  return svg;
 };
})();
