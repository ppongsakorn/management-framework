#!/usr/bin/env python3
"""Sound effects for ep11 (90 s remake): python3 sfx.py <size dir> <in.mp4> <out.mp4>"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '_common'))
from sfx_base import run
CUES = []
run(CUES)
