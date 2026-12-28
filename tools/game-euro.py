#!/usr/bin/env python3
# The euro sign of the game's own money: that of Commissioner turned round by 180 degrees, so that nobody takes it for real money. It is a font of one letter, and the letter is still €: whoever
# copies it or has it read aloud gets a euro. Style sheets name it before Commissioner where the money is the game's («Game euro»).
# Needs pip install fonttools brotli: python3 tools/game-euro.py. Run it again when Commissioner changes.
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.iup import iup_delta

EURO = 0x20AC


def turn(source, target, flavor):
    font = TTFont(source)
    cutter = subset.Subsetter(subset.Options(layout_features=[], hinting=False, notdef_outline=False, name_IDs=[0, 1, 13, 14], drop_tables=['DSIG', 'STAT', 'GDEF', 'GPOS', 'GSUB', 'MVAR', 'prep', 'gasp']))
    cutter.populate(unicodes=[EURO])
    cutter.subset(font)
    name = font.getBestCmap()[EURO]
    glyph, (wide, _) = font['glyf'][name], font['hmtx'][name]
    if glyph.isComposite(): raise SystemExit(f'{source}: the euro sign is made of other letters')
    points, ends = list(glyph.coordinates), glyph.endPtsOfContours
    middle = glyph.yMin + glyph.yMax # it stays as high as it was, and keeps the room on both sides, the other way round
    # every weight is what is added to the points of the thinnest: that turns round as well, and moves along with how much wider the letter gets
    for v in font['gvar'].variations[name] if 'gvar' in font else []:
        deltas, start = [], 0
        for end in [*ends, *(len(points) + i for i in range(4))]:
            part = v.coordinates[start:end + 1]
            if None in part: part = iup_delta(part, points[start:end + 1], [len(part) - 1]) if any(part) else [(0, 0)] * len(part)
            deltas += part
            start = end + 1
        wider = deltas[-3][0] - deltas[-4][0]
        v.coordinates = [(wider - x, -y) for x, y in deltas[:-4]] + deltas[-4:]
    for i, (x, y) in enumerate(points): glyph.coordinates[i] = (wide - x, middle - y)
    glyph.recalcBounds(font['glyf'])
    font['hmtx'][name] = (wide, glyph.xMin)
    for n in font['name'].names: # a changed font may not keep its name
        if n.nameID == 1: n.string = 'Tarifas game euro'
    font.flavor = flavor
    font.save(target)
    print(target)


turn('src/ui/fonts/commissioner-latin.woff2', 'src/ui/fonts/game-euro.woff2', 'woff2')
for weight in (600, 900): turn(f'lib/fonts/commissioner-latin-{weight}.ttf', f'lib/fonts/game-euro-{weight}.ttf', None)
