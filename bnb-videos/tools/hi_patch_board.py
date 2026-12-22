# Hindi-aware Skia document-board reels (R04/R06/R12 style render.py + scene.py): shaped Hindi caption words via PIL/raqm,
# danda as a caption break, and Wt() cue redirect (timing 'cue'). English builds unchanged. usage: python3 tools/hi_patch_board.py <reel_dir>
import sys
R = sys.argv[1]
p = f'{R}/render.py'; s = open(p).read()
old = """    def tw(self, f, s, track=0):
        return sum(f.getWidths(f.textToGlyphs(s))) + track * (len(s) - 1)

    def text(self, c, f, s, x, y, col, track=0):
        cx = x"""
new = """    def hword(self, s):
        # Hindi caption word: shaped by PIL/raqm (Skia drawString can't form Devanagari conjuncts), cached as a Skia image.
        # Devanagari runs use Noto Sans Devanagari; punctuation/Latin runs (commas, hyphen) use Inter.
        if not hasattr(self, '_hw'): self._hw = {}
        if s not in self._hw:
            import re as _re
            from PIL import Image, ImageDraw, ImageFont
            fd = ImageFont.truetype(str(HERE.parent / 'style-samples' / 'fonts' / 'NotoDeva-600.woff'), 50, layout_engine=ImageFont.Layout.RAQM)
            fl = ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-SemiBold.otf', 44, layout_engine=ImageFont.Layout.RAQM)
            runs = [(r, fd if _re.match(r'[\\u0900-\\u097f]', r) else fl) for r in _re.findall(r'[\\u0900-\\u097f]+|[^\\u0900-\\u097f]+', s)]
            x1 = sum(int(f.getlength(r)) for r, f in runs); im = Image.new('RGBA', (x1 + 6, 76), (0, 0, 0, 0)); d = ImageDraw.Draw(im); x = 0
            for r, f in runs: d.text((x, 56), r, font=f, fill=(30, 26, 22, 255), anchor="ls"); x += f.getlength(r)
            self._hw[s] = (skia.Image.fromarray(np.ascontiguousarray(np.asarray(im)), colorType=skia.ColorType.kRGBA_8888_ColorType), x1)
        return self._hw[s]

    def tw(self, f, s, track=0):
        if any('\\u0900' <= ch <= '\\u097f' for ch in s): return self.hword(s)[1]
        return sum(f.getWidths(f.textToGlyphs(s))) + track * (len(s) - 1)

    def text(self, c, f, s, x, y, col, track=0):
        if any('\\u0900' <= ch <= '\\u097f' for ch in s):
            im, _ = self.hword(s); p = skia.Paint(AntiAlias=True); p.setAlphaf(skia.Color4f.FromColor(col).fA)
            c.drawImage(im, x, y - 50, skia.SamplingOptions(skia.FilterMode.kLinear), p); return
        cx = x"""
if 'def hword' not in s:
    assert old in s, 'render.py layout differs'; s = s.replace(old, new)
    s = s.replace('re.search(r"[.,?!]$", w["w"])', 're.search(r"[.,?!\\u0964]$", w["w"])')
    open(p, 'w').write(s); print('patched', p)
p = f'{R}/scene.py'; s = open(p).read()
old = '''    ws = TIM["lines"][line - 1]["words"]
    hits'''
if 'Hindi build' not in s:
    assert old in s, 'scene.py Wt differs'
    s = s.replace(old, '''    ws = TIM["lines"][line - 1]["words"]
    cu = TIM.get("cue", {}).get(f"L{line:02d}", {}).get(word)  # Hindi build: English cue word -> Hindi word
    if cu:
        st = lambda x: x.replace("\\u0964", "").replace(",", "").replace("?", "")
        hs = [w for w in ws if st(w["w"]) == st(cu[0])]
        return hs[min(cu[1] if len(cu) > 1 else 0, len(hs) - 1)]["s"]
    hits''')
    open(p, 'w').write(s); print('patched', p)
