#!/usr/bin/env python3
# The euro sign of the game's own money: Commissioner's ordinary, upright € in a font of one letter. The letter is still €: whoever
# copies it or has it read aloud gets a euro. Style sheets name it before Commissioner where the money is the game's («Game euro»).
# Needs pip install fonttools brotli: python3 tools/game-euro.py. Run it again when Commissioner changes.
from fontTools import subset
from fontTools.ttLib import TTFont

EURO = 0x20AC


def make(source, target, flavor):
    font = TTFont(source)
    cutter = subset.Subsetter(subset.Options(layout_features=[], hinting=False, notdef_outline=False, name_IDs=[0, 1, 13, 14], drop_tables=['DSIG', 'STAT', 'GDEF', 'GPOS', 'GSUB', 'MVAR', 'prep', 'gasp']))
    cutter.populate(unicodes=[EURO])
    cutter.subset(font)
    name = font.getBestCmap()[EURO]
    if font['glyf'][name].isComposite(): raise SystemExit(f'{source}: the euro sign is made of other letters')
    for n in font['name'].names: # a font of our own may not keep the name of Commissioner
        if n.nameID == 1: n.string = 'Tarifas game euro'
    font.flavor = flavor
    font.save(target)
    print(target)


make('src/ui/fonts/commissioner-latin.woff2', 'src/ui/fonts/game-euro.woff2', 'woff2')
for weight in (600, 900): make(f'lib/fonts/commissioner-latin-{weight}.ttf', f'lib/fonts/game-euro-{weight}.ttf', None)
