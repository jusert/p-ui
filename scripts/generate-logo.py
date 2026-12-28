"""Regenerate the standalone brand lockup from the user-provided OFL font.
Optional tooling only: python -m pip install fonttools; python scripts/generate-logo.py
No DingTalk font modification or conversion.
"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen

root = Path(__file__).resolve().parent.parent
font = TTFont(root / 'JetBrainsMono-BoldItalic.ttf')
glyphs = font.getGlyphSet()
cmap = font.getBestCmap()
paths = []
cursor = 0
for character in 'summit':
    name = cmap[ord(character)]
    pen = SVGPathPen(glyphs)
    glyphs[name].draw(pen)
    paths.append(f'<path transform="translate({cursor} 0)" d="{pen.getCommands()}"/>')
    cursor += font['hmtx'][name][0]
scale = 0.034
width = round(83 + cursor * scale + 10)
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} 64" role="img" aria-label="Summit">
<title>Summit — original mountain mark and wordmark</title>
<g transform="translate(8 5) scale(1.1)"><path d="M5 38 23 7l9 15-5 9-4-7-8 14H5Z" fill="#19C76B"/><path d="m31 25 12 13H24l5-8 4 5h3l-7-8 2-2Z" fill="#BCE6CB"/></g>
<g transform="translate(77 46) scale({scale} -{scale})" fill="#F1FAF4">{''.join(paths)}</g>
</svg>'''
(root / 'public/brand/summit-logo.svg').write_text(svg, encoding='utf-8')
print(f'Generated summit-logo.svg ({width} x 64), outlined JetBrains Mono wordmark')
