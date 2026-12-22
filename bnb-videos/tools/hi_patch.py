# Make a reel page + its make_audio.py Hindi-aware (idempotent, English output unchanged):
#   Devanagari fallback font, cue-mapped word lookups (timing 'cue'), Hindi danda as a phrase break, 'hot' caption words.
# usage: python3 tools/hi_patch.py <reel_dir> ['<js W signature>'] ; prints what it changed.
import re, sys, os
R = sys.argv[1]; FONTDIR = os.path.relpath('style-samples/fonts', R)
def patch_html(p):
    s = open(p).read(); o = s
    if 'NotoDeva' not in s:
        ff = ''.join(f"@font-face{{font-family:NotoDeva;font-weight:{w};src:url({FONTDIR}/NotoDeva-{w}.woff)}}\n" for w in (500, 600, 700, 800))
        s = s.replace('@font-face', ff + '@font-face', 1)
        s = re.sub(r"(const SANS ?= ?')Inter(')", r"\1Inter, NotoDeva\2", s)
    # JS word lookup: insert cue redirect as the first statement of W()/wt()
    s = re.sub(r"(function W\((\w+), ?(\w+), ?(\w+) ?= ?0\) ?\{)(?! ?const cu)", lambda m: f"{m.group(1)} const cu=T.cue&&T.cue[{m.group(2)}]&&T.cue[{m.group(2)}][{m.group(3)}]; if(cu) return HW({m.group(2)},cu[0],cu[1]||0);", s)
    if 'function HW(' not in s and 'HW(' in s:
        s = s.replace('function W(', "function HW(id,word,nth){ const st=x=>x.replace(/[\\u0964,?]/g,''); const hs=LINE(id).words.filter(w=>st(w.w)===st(word)); if(!hs.length) throw new Error('hi word '+word+' not in '+id); return hs[Math.min(nth,hs.length-1)].s; }\nfunction W(", 1)
    s = s.replace("/[,.:?]$/.test(w.w)", "/[,.:?\\u0964]$/.test(w.w)").replace("/[.,]$/.test(w.w)", "/[.,?\\u0964]$/.test(w.w)")
    if "NotoDeva'" not in s and "fonts.load(" in s:
        s = re.sub(r"(document\.fonts\.load\('[^']*'\))", r"\1, document.fonts.load('500 44px NotoDeva'), document.fonts.load('700 44px NotoDeva')", s, count=1)
    if s != o: open(p, 'w').write(s); print('patched', p)
def patch_py(p):
    s = open(p).read(); o = s
    m = re.search(r"def W\((\w+), (\w+), (\w+)=0\):\n", s)
    if m and 'HINDI_CUE' not in s:
        lid, word, nth = m.groups()
        s = s.replace(m.group(0), m.group(0) + f"""    cu = TIM.get('cue', {{}}).get({lid}, {{}}).get({word})  # HINDI_CUE
    if cu:
        st = lambda x: x.replace('\\u0964', '').replace(',', '').replace('?', '')
        hs = [w['s'] for w in LN[{lid}]['words'] if st(w['w']) == st(cu[0])]
        return hs[min(cu[1] if len(cu) > 1 else 0, len(hs) - 1)]
""")
    if s != o: open(p, 'w').write(s); print('patched', p)
patch_html(f'{R}/index.html')
for f in ('audio/make_audio.py', 'make_audio.py'):
    if os.path.exists(f'{R}/{f}'): patch_py(f'{R}/{f}')
