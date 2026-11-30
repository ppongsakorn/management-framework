#!/usr/bin/env python3
"""pair.py <name-prefix e.g. r90-porters-5-forces> <size> : stack scene sheets two at a time into /tmp/r90/<prefix>-<size>-pairN.png"""
import sys
from PIL import Image
pre, size = sys.argv[1], sys.argv[2]
ims = [Image.open(f'/tmp/r90/{pre}-{size}-s{i}.png') for i in range(1, 7)]
for k in range(3):
    a, b = ims[2 * k], ims[2 * k + 1]; im = Image.new('RGB', (a.width, a.height + b.height)); im.paste(a, (0, 0)); im.paste(b, (0, a.height)); im.save(f'/tmp/r90/{pre}-{size}-pair{k + 1}.png'); print(f'/tmp/r90/{pre}-{size}-pair{k + 1}.png', im.size)
