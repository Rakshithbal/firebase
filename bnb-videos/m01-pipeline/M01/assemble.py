#!/usr/bin/env python
# -*- coding: utf-8 -*-
r"""
M01 final assembly - BUYNBUILD (BNB) "How to build a house in Karnataka - plot to keys".

    python F:\Users\Dell-PC\Downloads\Desktop\bnb\M01\assemble.py <command> [options]

  part N [--placeholders] [--force]    final\M01_partN.mp4  (chunked + resumable: rerun until it prints DONE)
  test                                 final\test_part1_90s.mp4 (part 1, 0-90 s, placeholder opener + segment shot)
  act A                                final\M01_act{A}.mp4  (parts 3A-2..3A joined by stream copy, chapters per segment)
  master                               final\M01_master.mp4 + M01_master_chapters.txt + .srt (20 s end-card hold)
  cuts [--plan|--replan] [--only c01,c02] [--parts] [--draft]
  shorts [--plan|--replan] [--only id1,id2] [--draft] [--max K]
  check [N ...|all] [--deep]

Every command stays under ~8 min of work (M01_BUDGET, seconds) and is safe to rerun: finished pieces are skipped,
stale pieces (inputs changed: audio_final appeared, a Blender shot landed, ...) are rebuilt.
Env: M01_THREADS (6)  M01_BUDGET (480)  M01_CRF (17)  M01_PRESET (veryfast)  M01_CHUNK (60 s)
See ASSEMBLY_NOTES.md.
"""
import argparse, json, math, os, re, shutil, subprocess, sys, time
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')
except Exception:
    pass

# ----------------------------------------------------------------------------------------------------------------- paths
ROOT = Path(r'F:\Users\Dell-PC\Downloads\Desktop\bnb')
M01 = ROOT / 'M01'
FINAL = M01 / 'final'
WORK = FINAL / '_work'
KIT = ROOT / 'bnb-kit-y10' / 'bnb-videos'
PART_DIRS = [KIT / 'm01', KIT / 'kit3d' / 'm01']          # m01\partN (timing.json, audio_full / audio_final)
CHAPTERS = KIT / 'kit3d' / 'm01' / 'chapters'
BRAND = KIT / 'brand'
SHOTS = ROOT / 'blender_m01' / 'out'
BEATS = M01 / 'assets' / 'shorts_beats.json'
INTER = KIT / 'kit3d' / 'assets' / 'Inter-var.woff'
MONO = KIT / 'm01-style-test' / 'fonts' / 'IBMPlexMono-500.woff2'

# ------------------------------------------------------------------------------------------------------------ settings
FPS = 30
NAVY, ORANGE, WHITE = '#0E2440', '#EF4B06', '#FFFFFF'
THREADS = int(os.environ.get('M01_THREADS', '6'))       # keep the box usable while the RTX renders
BUDGET = float(os.environ.get('M01_BUDGET', '480'))     # seconds of work per invocation (tool limit is 10 min)
CRF = os.environ.get('M01_CRF', '17')
PRESET = os.environ.get('M01_PRESET', 'veryfast')
CHUNK = float(os.environ.get('M01_CHUNK', '60'))
BIG = Path(os.environ.get('M01_BIG_OUT', str(FINAL)))  # acts + master can go to another drive
SEG_DUR = 6.0          # nominal segment-shot length
SEG_XFADE = 0.75       # dissolve from the shot back to the table
SEG_IN = 0.0           # 0 = hard cut into the shot
END_HOLD = 20.0        # end-screen hold (master, act 3, publish versions of parts)
SHOT_MATRIX = os.environ.get('M01_SHOT_MATRIX', 'bt601')  # untagged Blender mp4s: swscale default = BT.601 limited
ACT_NAMES = {1: 'Before you build', 2: 'Building the structure', 3: 'Finishing and moving in'}
TITLE = 'How to build a house in Karnataka \u2014 plot to keys'

LEGAL = {4, 5, 6, 7, 14, 18, 43}
STRUCT = {8, 13, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 33, 34, 40, 42}
RULES = {3, 12, 20}
T0 = time.time()
LOG = None


# --------------------------------------------------------------------------------------------------------------- utils
def log(*a):
    global LOG
    s = ' '.join(str(x) for x in a)
    print(s, flush=True)
    try:
        if LOG is None:
            WORK.mkdir(parents=True, exist_ok=True)
            LOG = open(WORK / 'assemble.log', 'a', encoding='utf-8')
        LOG.write(time.strftime('%H:%M:%S ') + s + '\n'); LOG.flush()
    except Exception:
        pass


def elapsed():
    return time.time() - T0


def run(cmd, cwd=None, capture=False, check=True):
    cmd = [str(c) for c in cmd]
    if LOG:
        LOG.write('  $ ' + ' '.join(('"%s"' % c) if (' ' in c or ';' in c) else c for c in cmd) + '\n'); LOG.flush()
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=not capture or None)
    if check and r.returncode != 0:
        err = r.stderr if isinstance(r.stderr, str) else r.stderr.decode('utf-8', 'replace')
        raise RuntimeError('command failed (%d): %s\n%s' % (r.returncode, ' '.join(cmd[:12]), err[-3000:]))
    return r


def ff(*args, cwd=None):
    return run(['ffmpeg', '-hide_banner', '-nostdin', '-y', '-v', 'error'] + list(args), cwd=cwd)


def probe(path):
    r = run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-show_chapters', '-of', 'json', str(path)])
    j = json.loads(r.stdout)
    v = next((s for s in j['streams'] if s['codec_type'] == 'video'), None)
    a = next((s for s in j['streams'] if s['codec_type'] == 'audio'), None)
    return j, v, a


def vframes(vs):
    if vs is None:
        return 0
    if vs.get('nb_frames', 'N/A') not in ('N/A', None):
        return int(vs['nb_frames'])
    return round(float(vs.get('duration', 0)) * FPS)


def sig(path):
    p = Path(path)
    if not p.exists():
        return None
    st = p.stat()
    return [str(p), st.st_size, int(st.st_mtime)]


def fr(t):                     # seconds -> frame index (nearest)
    return int(math.floor(t * FPS + 0.5))


def tsec(f):
    return '%.6f' % (f / FPS)


def atomic_out(path):
    path = Path(path)
    return path.with_name(path.stem + '.tmp' + path.suffix)


def finish(tmp, out):
    out = Path(out)
    if out.exists():
        out.unlink()
    Path(tmp).rename(out)


def venc(crf=None):
    return ['-c:v', 'libx264', '-preset', PRESET, '-crf', str(crf or CRF), '-profile:v', 'high', '-pix_fmt', 'yuv420p',
            '-g', '60', '-threads', str(THREADS), '-colorspace', 'bt709', '-color_primaries', 'bt709',
            '-color_trc', 'bt709', '-color_range', 'tv', '-video_track_timescale', '15360']


AENC = ['-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-ac', '2']


def color_chain(vs, default_matrix='bt709', default_range='tv', w=1920, h=1080):
    """scale + convert any input to 1920x1080 BT.709 limited yuv420p (table renders are full-range JPEG YUV:
    part 1 = BT.601 matrix, parts 2-3 = BT.709 matrix, both correctly tagged)."""
    cs = (vs or {}).get('color_space', '')
    cr = (vs or {}).get('color_range', '')
    pix = (vs or {}).get('pix_fmt', '')
    m = 'bt601' if cs in ('bt470bg', 'smpte170m', 'bt601') else 'bt709' if cs == 'bt709' else default_matrix
    rg = 'full' if (cr == 'pc' or pix.startswith('yuvj')) else 'limited' if cr == 'tv' else default_range
    rg = {'tv': 'limited', 'pc': 'full'}.get(rg, rg)
    return ('scale=w=%d:h=%d:force_original_aspect_ratio=decrease:in_range=%s:out_range=limited:in_color_matrix=%s:'
            'out_color_matrix=bt709:flags=bicubic,pad=%d:%d:(ow-iw)/2:(oh-ih)/2:color=0x0E2440,setsar=1,format=yuv420p'
            % (w, h, rg, m, w, h))


def rgb_chain(w=1920, h=1080):
    return 'scale=w=%d:h=%d:out_range=limited:out_color_matrix=bt709,setsar=1,format=yuv420p' % (w, h)


# --------------------------------------------------------------------------------------------------------- kit / parts
def part_dir(n):
    for d in PART_DIRS:
        if (d / ('part%d' % n) / 'timing.json').exists():
            return d / ('part%d' % n)
    return None


def audio_source(n):
    for d in PART_DIRS:
        p = d / ('part%d' % n) / 'audio_final.m4a'
        if p.exists() and p.stat().st_size > 1000:
            return p, 'audio_final'
    for d in PART_DIRS:
        p = d / ('part%d' % n) / 'audio_full.m4a'
        if p.exists():
            return p, 'audio_full'
    return None, None


_TIMING = {}


def timing(n):
    if n not in _TIMING:
        d = part_dir(n)
        _TIMING[n] = json.load(open(d / 'timing.json', encoding='utf-8')) if d else None
    return _TIMING[n]


def secs(n):
    t = timing(n)
    return sorted((int(k), float(v)) for k, v in t['secs'].items())


def part_frames(n):
    return fr(timing(n)['total'])


def table_path(n):
    return M01 / ('M01_part%d_table.mp4' % n)


def final_path(n):
    return FINAL / ('M01_part%d.mp4' % n)


_TITLES = None


def seg_titles():
    global _TITLES
    if _TITLES is None:
        _TITLES = {}
        for k in range(1, 46):
            p = CHAPTERS / ('s%02d.js' % k)
            t = 'Segment %d' % k
            if p.exists():
                first = open(p, encoding='utf-8').readline()
                m = re.match(r'//\s*S\d+\s*\u00b7\s*(.+)', first)
                if m:
                    t = re.split(r'\s+\u2014\s+|\s+\(lead verb|\s+\(|\s+\u2014|\.\s+Lead verb|\s+-\s+opens', m.group(1))[0].strip()
                    t = t.rstrip(' .')
            _TITLES[k] = t
    return _TITLES


def seg_end(n, k):
    """end of segment k inside part n = start of the next segment, or the end-card start."""
    ss = secs(n)
    for i, (kk, s) in enumerate(ss):
        if kk == k:
            return ss[i + 1][1] if i + 1 < len(ss) else float(timing(n)['endcard'])
    raise KeyError(k)


def seg_part(k):
    return (k - 1) // 5 + 1


def lines_of(k):
    return [L for L in timing(seg_part(k))['lines'] if L['sec'] == k]


def disclaimer(k):
    if k in LEGAL:
        return 'Confirm with an advocate.'
    if k in STRUCT:
        return 'Confirm with your engineer.'
    if k in RULES:
        return 'Check the current rules with your local authority.'
    return ''


# ------------------------------------------------------------------------------------------------------------ fonts/cards
def ensure_fonts():
    """static Inter ExtraBold (for PIL cards and libass captions) instanced from the kit's variable Inter."""
    fd = WORK / 'fonts'
    fd.mkdir(parents=True, exist_ok=True)
    out = fd / 'BNBInter-ExtraBold.ttf'
    if not out.exists():
        try:
            from fontTools.ttLib import TTFont
            from fontTools.varLib import instancer
            f = TTFont(str(INTER))
            f.flavor = None
            inst = instancer.instantiateVariableFont(f, {'wght': 800, 'opsz': 32})
            for rec in inst['name'].names:
                if rec.nameID in (1, 4, 16):
                    rec.string = 'BNB Inter ExtraBold'
                elif rec.nameID == 6:
                    rec.string = 'BNBInter-ExtraBold'
                elif rec.nameID in (2, 17):
                    rec.string = 'Regular'
            inst.save(str(out))
        except Exception as e:
            log('font instancing failed (%s); falling back to Segoe UI Black' % e)
            shutil.copy(r'C:\Windows\Fonts\seguibl.ttf', out)
    return out


def pil_font(size, mono=False):
    from PIL import ImageFont
    if mono:
        for p in (MONO, Path(r'C:\Windows\Fonts\consola.ttf')):
            try:
                return ImageFont.truetype(str(p), size)
            except Exception:
                pass
    return ImageFont.truetype(str(ensure_fonts()), size)


def wrap(draw, text, font, maxw):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if draw.textlength(t, font=font) <= maxw or not cur:
            cur = t
        else:
            lines.append(cur); cur = w
    if cur:
        lines.append(cur)
    return lines


def make_card(path, title, kicker='', foot='', size=(1920, 1080), sub=''):
    from PIL import Image, ImageDraw
    W, H = size
    im = Image.new('RGB', size, NAVY)
    d = ImageDraw.Draw(im)
    logo = BRAND / 'bnb_logo_white.png'
    if logo.exists():
        lg = Image.open(logo).convert('RGBA')
        lw = int(W * 0.11)
        lg = lg.resize((lw, int(lg.height * lw / lg.width)))
        im.paste(lg, (int(W * 0.06), int(H * 0.09)), lg)
    x = int(W * 0.06)
    if kicker:
        d.text((x, int(H * 0.36)), kicker.upper(), font=pil_font(int(H * 0.026), mono=True), fill=ORANGE)
    f = pil_font(int(H * 0.085))
    y = int(H * 0.42)
    for ln in wrap(d, title, f, int(W * 0.84)):
        d.text((x, y), ln, font=f, fill=WHITE)
        y += int(H * 0.1)
    d.rectangle([x, y + int(H * 0.02), x + int(W * 0.08), y + int(H * 0.02) + 6], fill=ORANGE)
    if sub:
        fs = pil_font(int(H * 0.034))
        yy = y + int(H * 0.06)
        for ln in wrap(d, sub, fs, int(W * 0.84)):
            d.text((x, yy), ln, font=fs, fill='#C9D3E3'); yy += int(H * 0.048)
    if foot:
        d.text((x, int(H * 0.9)), foot, font=pil_font(int(H * 0.022), mono=True), fill='#8FA0BC')
    im.save(path)
    return path


def placeholder_clip(path, label, sub, dur, color):
    """solid navy frames with a label - stands in for a Blender shot that does not exist yet (test only)."""
    from PIL import Image, ImageDraw
    png = Path(path).with_suffix('.png')
    im = Image.new('RGB', (1920, 1080), color)
    d = ImageDraw.Draw(im)
    f = pil_font(120)
    tw = d.textlength(label, font=f)
    d.text(((1920 - tw) / 2, 430), label, font=f, fill=WHITE)
    fs = pil_font(40, mono=True)
    sw = d.textlength(sub, font=fs)
    d.text(((1920 - sw) / 2, 600), sub, font=fs, fill=ORANGE)
    im.save(png)
    # a moving orange bar makes frame accuracy visible when scrubbing
    tmp = atomic_out(path)
    ff('-loop', '1', '-framerate', FPS, '-t', '%.3f' % dur, '-i', png,
       '-vf', rgb_chain() + ",drawbox=x='mod(t*720,1920)':y=1000:w=40:h=20:color=0xEF4B06:t=fill",
       *venc(20), '-an', tmp)
    finish(tmp, path)
    return path


# ------------------------------------------------------------------------------------------------------------- overlays
def shot_path(sid):
    return SHOTS / (sid + '.mp4')


def overlays_for(n, placeholders=False, t_end=None):
    """opener (replaces the lead-in hold, opaque) + segment shots (6 s, dissolve 0.75 s back to the table)."""
    t = timing(n)
    ovs, missing = [], []
    items = [('op%02d' % n, 0.0, float(t['open']), 0.0, 'opener')]
    for k, s in secs(n):
        items.append(('seg_S%02d' % k, s, None, SEG_XFADE, 'segment'))
    for sid, start, dur, fade, kind in items:
        if t_end is not None and start >= t_end:
            continue
        p = shot_path(sid)
        src = 'blender'
        if not p.exists():
            missing.append(sid)
            if not placeholders:
                continue
            pd = WORK / 'placeholders'
            pd.mkdir(parents=True, exist_ok=True)
            p = pd / (sid + '.mp4')
            d0 = dur if dur else SEG_DUR
            if not p.exists() or p.stat().st_size < 1000:
                if kind == 'opener':
                    placeholder_clip(p, 'OPENER %s' % sid, 'placeholder \u00b7 replaces the %.0f s lead-in hold' % d0, d0, NAVY)
                else:
                    placeholder_clip(p, 'SEGMENT SHOT %s' % sid, 'placeholder \u00b7 6 s \u00b7 dissolves back to the table', d0, '#173A66')
            src = 'placeholder'
        _, vs, _ = probe(p)
        real = float(vs.get('duration') or 0) or SEG_DUR
        if dur is None:
            dur = min(real, 12.0)
        ovs.append(dict(id=sid, path=str(p), start=fr(start) / FPS, dur=round(dur * FPS) / FPS, fade=fade, kind=kind,
                        src=src, real_dur=real, vs=vs, sig=sig(p)))
        if kind == 'opener' and abs(real - dur) > 0.05:
            log('  note: %s is %.2f s, lead-in is %.2f s -> %s' % (sid, real, dur, 'trimmed' if real > dur else 'last frame held'))
    return ovs, missing


def ov_filter(idx, ov, c0, c1, label):
    s, d = ov['start'], ov['dur']
    off = max(0.0, c0 - s)
    place = max(0.0, s - c0)
    chain = ['fps=%d' % FPS, color_chain(ov['vs'], default_matrix=SHOT_MATRIX), 'format=yuva420p',
             'tpad=stop_mode=clone:stop_duration=%.3f' % d, 'trim=end=%.6f' % d, 'setpts=PTS-STARTPTS']
    if SEG_IN > 0 and ov['kind'] == 'segment':
        chain.append('fade=t=in:st=0:d=%.3f:alpha=1' % SEG_IN)
    if ov['fade'] > 0:
        chain.append('fade=t=out:st=%.6f:d=%.6f:alpha=1' % (d - ov['fade'], ov['fade']))
    chain += ['trim=start=%.6f' % off, 'setpts=PTS-STARTPTS+%.6f/TB' % place]
    return '[%d:v]%s[%s]' % (idx, ','.join(chain), label)


# ----------------------------------------------------------------------------------------------------------- part build
def build_part(n, out, t_end=None, chunk=CHUNK, placeholders=False, force=False, wd=None):
    """chunked, resumable. Returns True when `out` is complete."""
    tbl = table_path(n)
    t = timing(n)
    if t is None:
        log('part %d: timing.json missing - skip' % n); return False
    if not tbl.exists():
        log('part %d: table render %s missing - skip' % (n, tbl.name)); return False
    asrc, akind = audio_source(n)
    if asrc is None:
        log('part %d: no narration audio - skip' % n); return False
    wd = Path(wd or WORK / ('part%d' % n))
    wd.mkdir(parents=True, exist_ok=True)
    _, tvs, _ = probe(tbl)
    tframes = vframes(tvs)
    N = part_frames(n) if t_end is None else fr(t_end)
    ovs, missing = overlays_for(n, placeholders, t_end)
    log('part %d: %d target frames (%.3f s), table has %d frames%s; audio=%s; overlays: %s; missing shots: %s' % (
        n, N, N / FPS, tframes, (' -> last frame held +%d' % (N - tframes)) if tframes < N and t_end is None else '',
        akind, ', '.join('%s(%s)' % (o['id'], o['src']) for o in ovs) or 'none', ', '.join(missing) or 'none'))
    cf = fr(chunk)
    chunks = [(i, f0, min(N, f0 + cf)) for i, f0 in enumerate(range(0, N, cf))]
    est, done = 75.0, 0
    for i, f0, f1 in chunks:
        c0, c1 = f0 / FPS, f1 / FPS
        my = [o for o in ovs if o['start'] < c1 and o['start'] + o['dur'] > c0]
        cfile = wd / ('chunk_%03d.mp4' % i)
        sfile = wd / ('chunk_%03d.json' % i)
        s = dict(table=sig(tbl), f0=f0, f1=f1, crf=CRF, preset=PRESET, v=3,
                 ovs=[[o['id'], o['sig'], o['start'], o['dur'], o['fade']] for o in my])
        if not force and cfile.exists() and sfile.exists() and json.load(open(sfile)) == s:
            done += 1; continue
        if elapsed() + est > BUDGET:
            log('part %d: time budget reached (%d/%d chunks done) - PARTIAL, rerun the same command to continue' % (n, done, len(chunks)))
            return False
        t1 = time.time()
        inputs = ['-threads', str(THREADS), '-ss', tsec(f0), '-t', '%.6f' % (c1 - c0 + 0.5), '-i', tbl]
        g = ['[0:v]%s,tpad=stop_mode=clone:stop_duration=3[b0]' % color_chain(tvs)]
        last = 'b0'
        for j, o in enumerate(my):
            inputs += ['-i', o['path']]
            g.append(ov_filter(j + 1, o, c0, c1, 'o%d' % j))
            g.append('[%s][o%d]overlay=eof_action=pass:repeatlast=0:format=yuv420[b%d]' % (last, j, j + 1))
            last = 'b%d' % (j + 1)
        g.append('[%s]format=yuv420p[v]' % last)
        tmp = atomic_out(cfile)
        ff(*inputs, '-filter_complex', ';'.join(g), '-filter_complex_threads', str(THREADS), '-map', '[v]', '-an',
           '-frames:v', f1 - f0, *venc(), tmp)
        finish(tmp, cfile)
        json.dump(s, open(sfile, 'w'))
        dt = time.time() - t1
        est = max(est * 0.5, dt * 1.15)
        done += 1
        log('  chunk %d/%d  %s-%s s  %d overlay(s)  %.0f s  (%.0f fps)' % (done, len(chunks), tsec(f0), tsec(f1), len(my), dt, (f1 - f0) / dt))
    # join: video chunks (stream copy, every chunk starts on an IDR) + audio padded/trimmed to exactly N frames
    if elapsed() + 90 > BUDGET:
        log('part %d: all chunks done; join needs a fresh budget - rerun the same command' % n); return False
    lst = wd / 'chunks.txt'
    lst.write_text(''.join("file '%s'\n" % (wd / ('chunk_%03d.mp4' % i)).as_posix() for i, _, _ in chunks), encoding='utf-8')
    aout = wd / 'audio.m4a'
    asig = dict(src=sig(asrc), N=N, v=2)
    asf = wd / 'audio.json'
    if force or not aout.exists() or not asf.exists() or json.load(open(asf)) != asig:
        tmp = atomic_out(aout)
        ff('-i', asrc, '-vn', '-af', 'aresample=48000,apad,atrim=end=%s' % tsec(N), *AENC, tmp)
        finish(tmp, aout); json.dump(asig, open(asf, 'w'))
    tmp = atomic_out(out)
    ff('-f', 'concat', '-safe', '0', '-i', lst, '-i', aout, '-map', '0:v', '-map', '1:a', '-c', 'copy',
       '-movflags', '+faststart', '-metadata', 'title=M01 part %d - %s' % (n, TITLE), tmp)
    finish(tmp, out)
    j, vs, as_ = probe(out)
    man = dict(part=n, out=str(out), frames=vframes(vs), target_frames=N, table_frames=tframes,
               held_end_frames=max(0, N - tframes) if t_end is None else 0, audio=str(asrc), audio_kind=akind,
               overlays=[{k: o[k] for k in ('id', 'src', 'start', 'dur', 'fade', 'path')} for o in ovs], missing=missing,
               built=time.strftime('%Y-%m-%d %H:%M:%S'), crf=CRF, preset=PRESET)
    json.dump(man, open(wd / 'manifest.json', 'w'), indent=1)
    log('part %d: DONE -> %s  (%d frames, video %.3f s, audio %.3f s)' % (
        n, out, man['frames'], float(vs['duration']), float(as_['duration'])))
    return True


def cmd_part(a):
    for n in a.n:
        if not build_part(n, final_path(n), placeholders=a.placeholders, force=a.force):
            return


def cmd_test(a):
    out = FINAL / 'test_part1_90s.mp4'
    ok = build_part(1, out, t_end=90.0, chunk=45.0, placeholders=True, force=a.force, wd=WORK / 'test_part1_90s')
    if ok:
        check_test(out)


# ------------------------------------------------------------------------------------------------------- analysis/check
def caption_offsets(video, n, t0, t1, skip=()):
    """frame offset of every caption onset (burned-in captions) vs timing.json line starts, measured in [t0,t1)."""
    import numpy as np
    r = run(['ffmpeg', '-v', 'error', '-threads', str(THREADS), '-ss', '%.3f' % t0, '-t', '%.3f' % (t1 - t0), '-i', str(video),
             '-vf', 'crop=1920:110:0:965,scale=480:28:flags=area,format=gray', '-f', 'rawvideo', '-'], capture=True)
    a = np.frombuffer(r.stdout, np.uint8).reshape(-1, 28, 480)[:, 4:24, 100:380].astype(np.float32)
    ink = a.mean(axis=(1, 2))
    d = ink[1:] - ink[:-1]
    offs = []
    for L in timing(n)['lines']:
        s = L['start']
        if not (t0 + 0.6 < s < t1 - 0.6) or any(a0 - 0.6 <= s <= a1 + 0.6 for a0, a1 in skip):
            continue
        E = fr(s - t0)
        lo, hi = max(1, E - 14), min(len(d) - 1, E + 14)
        if hi <= lo:
            continue
        i = int(np.argmax(d[lo:hi]))
        offs.append(lo + i - E)
    if not offs:
        return None, 0, 0
    med = float(np.median(offs))
    spread = sum(1 for o in offs if abs(o - med) > 1)
    return med, len(offs), spread


def pcm(path, t0, dur, sr=8000):
    import numpy as np
    r = run(['ffmpeg', '-v', 'error', '-ss', '%.3f' % t0, '-t', '%.3f' % dur, '-i', str(path), '-vn', '-ac', '1', '-ar', str(sr),
             '-f', 's16le', '-'], capture=True)
    return np.frombuffer(r.stdout, np.int16).astype(np.float32)


def audio_lag_ms(ref, test, t0=0.0, dur=60.0, t0_test=None, sr=8000):
    """positive = test audio is late vs reference."""
    import numpy as np
    a, b = pcm(ref, t0, dur, sr), pcm(test, t0 if t0_test is None else t0_test, dur, sr)
    n = min(len(a), len(b))
    if n < sr:
        return None
    a, b = a[:n] - a[:n].mean(), b[:n] - b[:n].mean()
    m = 1 << (2 * n - 1).bit_length()
    c = np.fft.irfft(np.fft.rfft(b, m) * np.conj(np.fft.rfft(a, m)), m)
    lag = int(np.argmax(np.concatenate([c[-sr // 2:], c[:sr // 2]]))) - sr // 2
    return lag * 1000.0 / sr


def loudness(path):
    r = run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(path), '-map', '0:a:0', '-af', 'ebur128=peak=true', '-f', 'null', '-'],
            check=False)
    s = r.stderr.split('Summary:')[-1]
    I = re.search(r'I:\s+(-?[\d.]+|-inf) LUFS', s)
    P = re.search(r'Peak:\s+(-?[\d.]+|-inf) dBFS', s)
    return (float(I.group(1)) if I else None), (float(P.group(1)) if P else None)


def check_test(out):
    log('\n== test sync proof: %s' % out.name)
    tbl = table_path(1)
    skip = [(0.0, 12.0), (12.0, 18.0)]
    m0, n0, s0 = caption_offsets(tbl, 1, 12.0, 90.0, skip)
    m1, n1, s1 = caption_offsets(out, 1, 12.0, 90.0, skip)
    log('caption onsets vs timing.json, 18-90 s: table render median %+.0f frame (%d lines, %d outliers) | test output %+.0f frame (%d lines, %d outliers) -> %s'
        % (m0, n0, s0, m1, n1, s1, 'IDENTICAL picture timing' if m0 == m1 else 'MISMATCH'))
    asrc, _ = audio_source(1)
    log('audio lag vs narration source (0-60 s): %+.2f ms' % audio_lag_ms(asrc, out, 0, 60))
    log('audio lag vs narration source (60-89 s): %+.2f ms' % audio_lag_ms(asrc, out, 60, 29))
    import numpy as np
    # opener region is the placeholder, table region after 18.75 s is untouched table picture
    for tt, what in ((6.0, 'opener placeholder'), (15.0, 'segment-shot placeholder'), (18.4, 'dissolve'), (30.0, 'table')):
        r1 = run(['ffmpeg', '-v', 'error', '-ss', '%.3f' % tt, '-i', str(out), '-frames:v', '1', '-vf', 'scale=96:54,format=gray', '-f', 'rawvideo', '-'], capture=True)
        r2 = run(['ffmpeg', '-v', 'error', '-ss', '%.3f' % tt, '-i', str(tbl), '-frames:v', '1', '-vf', 'scale=96:54:in_range=full:out_range=limited,format=gray', '-f', 'rawvideo', '-'], capture=True)
        diff = float(np.abs(np.frombuffer(r1.stdout, np.uint8).astype(int) - np.frombuffer(r2.stdout, np.uint8).astype(int)).mean())
        log('  t=%5.1f s  %-26s mean |output - table| = %5.1f' % (tt, what, diff))


def fmt_ts(t, hours=False):
    t = int(t)
    h, m, s = t // 3600, t % 3600 // 60, t % 60
    return '%d:%02d:%02d' % (h, m, s) if (hours or h) else '%d:%02d' % (m, s)


def table_print(rows, head):
    w = [max(len(str(r[i])) for r in rows + [head]) for i in range(len(head))]
    line = '  '.join(str(h).ljust(w[i]) for i, h in enumerate(head))
    print(line); print('-' * len(line))
    for r in rows:
        print('  '.join(str(c).ljust(w[i]) for i, c in enumerate(r)))


def check_file(path, expect=None, ref_audio=None, deep_part=None):
    if not Path(path).exists():
        return [Path(path).name, 'MISSING'] + [''] * 7
    j, vs, as_ = probe(path)
    vd = float(vs.get('duration', 0)) if vs else 0
    ad = float(as_.get('duration', 0)) if as_ else 0
    nf = vframes(vs)
    I, P = loudness(path) if as_ else (None, None)
    notes = []
    if vs:
        if vs.get('color_space') != 'bt709' or vs.get('pix_fmt') != 'yuv420p':
            notes.append('tags %s/%s' % (vs.get('pix_fmt'), vs.get('color_space')))
    if expect is not None and abs(nf - expect) > 0:
        notes.append('frames %+d vs target' % (nf - expect))
    if as_ and abs(vd - ad) > 1.0 / FPS + 0.025:
        notes.append('A/V length differs')
    if len(j.get('chapters', [])):
        notes.append('%d chapters' % len(j['chapters']))
    if ref_audio:
        lag = audio_lag_ms(ref_audio, path, 30, 30)
        notes.append('audio lag %+.1f ms' % lag if lag is not None else 'lag n/a')
    if deep_part:
        m, cnt, sp = caption_offsets(path, deep_part, 0, min(vd, 600))
        notes.append('caption onset median %+.0f fr (%d lines)' % (m, cnt) if m is not None else 'no captions measured')
    if I is not None and as_ and (I < -16.5 or I > -12.5):
        notes.append('loudness off -14')
    return [Path(path).name, 'ok', '%.3f' % vd, nf, '%.3f' % ad, '%+.0f' % ((ad - vd) * 1000),
            '%.1f' % I if I is not None else '-', '%.1f' % P if P is not None else '-', '; '.join(notes)]


def cmd_check(a):
    parts = list(range(1, 10)) if (not a.n or a.n == ['all']) else [int(x) for x in a.n]
    print('\n### INPUTS')
    rows = []
    for n in parts:
        t = timing(n)
        tbl = table_path(n)
        asrc, akind = audio_source(n)
        if tbl.exists():
            _, vs, as_ = probe(tbl)
            nf = vframes(vs)
            short = part_frames(n) - nf
            tinfo = '%d fr (%s)' % (nf, 'ok' if short == 0 else ('%d short -> hold end card' % short if short > 0 else '%d long -> trimmed' % -short))
        else:
            tinfo = 'MISSING'
        ad = float(probe(asrc)[0]['format']['duration']) if asrc else 0
        op = shot_path('op%02d' % n).exists()
        segs = [k for k, _ in secs(n)] if t else []
        have = [k for k in segs if shot_path('seg_S%02d' % k).exists()]
        loud = loudness(asrc)[0] if asrc else None
        rows.append(['part%d' % n, '%.2f s / %d fr' % (t['total'], part_frames(n)) if t else 'MISSING', tinfo,
                     '%s %.2f s %s LUFS' % (akind, ad, '%.1f' % loud if loud is not None else '?') if asrc else 'MISSING',
                     'yes' if op else 'missing', '%d/%d' % (len(have), len(segs)),
                     ', '.join('S%02d' % k for k in segs if k not in have)])
    table_print(rows, ['part', 'timing total', 'table render', 'audio (final preferred)', 'opener', 'seg shots', 'missing seg shots'])

    print('\n### TABLE RENDERS (inputs, A/V)')
    rows = []
    for n in parts:
        if table_path(n).exists():
            asrc, _ = audio_source(n)
            rows.append(check_file(table_path(n), part_frames(n), ref_audio=asrc, deep_part=n if a.deep else None))
    if rows:
        table_print(rows, ['file', 'state', 'video s', 'frames', 'audio s', 'A-V ms', 'LUFS', 'TP dB', 'notes'])

    print('\n### OUTPUTS')
    rows = []
    for n in parts:
        asrc, _ = audio_source(n)
        rows.append(check_file(final_path(n), part_frames(n) if timing(n) else None, ref_audio=asrc if final_path(n).exists() else None,
                               deep_part=n if (a.deep and final_path(n).exists()) else None))
    for p in [FINAL / 'test_part1_90s.mp4'] + [BIG / ('M01_act%d.mp4' % i) for i in (1, 2, 3)] + [BIG / 'M01_master.mp4']:
        if p.exists():
            rows.append(check_file(p, fr(90) if p.name.startswith('test') else None,
                                   ref_audio=audio_source(1)[0] if p.name.startswith('test') else None))
    for sub in ('cuts', 'parts_publish', 'shorts'):
        for p in sorted((FINAL / sub).glob('*.mp4')) if (FINAL / sub).exists() else []:
            if '.tmp' not in p.name:
                rows.append(check_file(p))
    table_print(rows, ['file', 'state', 'video s', 'frames', 'audio s', 'A-V ms', 'LUFS', 'TP dB', 'notes'])
    if FINAL.joinpath('test_part1_90s.mp4').exists() and a.deep:
        check_test(FINAL / 'test_part1_90s.mp4')


# ------------------------------------------------------------------------------------------------------ chapters / srt
def ffmeta_escape(s):
    return re.sub(r'([=;#\\\n])', r'\\\1', s)


def chapter_list(parts, offsets):
    T = seg_titles()
    ch = []
    for n, off in zip(parts, offsets):
        for i, (k, s) in enumerate(secs(n)):
            ch.append((off + (0.0 if i == 0 else s), k, T[k]))
    return ch


def write_ffmeta(path, title, chapters, total):
    out = [';FFMETADATA1', 'title=' + ffmeta_escape(title), 'artist=BUYNBUILD (BNB)', '']
    for i, (st, k, t) in enumerate(chapters):
        en = chapters[i + 1][0] if i + 1 < len(chapters) else total
        out += ['[CHAPTER]', 'TIMEBASE=1/1000', 'START=%d' % int(st * 1000), 'END=%d' % int(en * 1000),
                'title=' + ffmeta_escape('%02d \u00b7 %s' % (k, t)), '']
    Path(path).write_text('\n'.join(out), encoding='utf-8')


def write_chapters_txt(path, chapters, total, header=''):
    hours = total >= 3600
    L = [header] if header else []
    for i, (st, k, t) in enumerate(chapters):
        L.append('%s %s' % (fmt_ts(0 if i == 0 else st, hours), t))
    Path(path).write_text('\n'.join(L) + '\n', encoding='utf-8')


def srt_ts(t):
    ms = int(round(t * 1000))
    return '%02d:%02d:%02d,%03d' % (ms // 3600000, ms // 60000 % 60, ms // 1000 % 60, ms % 1000)


def write_srt(path, parts, offsets, rng=None):
    out, i = [], 1
    for n, off in zip(parts, offsets):
        for L in timing(n)['lines']:
            s, e = L['start'], L['end']
            if rng:
                if s < rng[0] or e > rng[1]:
                    continue
            out.append('%d\n%s --> %s\n%s\n' % (i, srt_ts(off + s), srt_ts(off + e), L['text']))
            i += 1
    Path(path).write_text('\n'.join(out), encoding='utf-8')


# ------------------------------------------------------------------------------------------------------------ acts/master
def endhold_clip(src_video, out, dur=END_HOLD):
    """last frame of src held for `dur` s (+ silent AAC) with the same encoder settings -> stream-copy compatible."""
    s = dict(src=sig(src_video), dur=dur, crf=CRF, preset=PRESET)
    sf = Path(str(out) + '.json')
    if Path(out).exists() and sf.exists() and json.load(open(sf)) == s:
        return out
    last = Path(out).with_suffix('.last.mkv')
    ff('-sseof', '-0.5', '-i', src_video, '-map', '0:v', '-vf', 'reverse', '-frames:v', '1', '-c:v', 'ffv1', last)
    tmp = atomic_out(out)
    ff('-i', last, '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo',
       '-filter_complex', '[0:v]loop=loop=-1:size=1,setpts=N/%d/TB,format=yuv420p[v]' % FPS,
       '-map', '[v]', '-map', '1:a', '-frames:v', fr(dur), '-t', '%.3f' % dur, *venc(), *AENC, '-shortest', tmp)
    finish(tmp, out)
    json.dump(s, open(sf, 'w'))
    last.unlink(missing_ok=True)
    return out


def join_parts(parts, out, title, endhold=False, faststart=True):
    miss = [n for n in parts if not final_path(n).exists()]
    if miss:
        log('%s: waiting on part final(s) %s - run `part N` first. skip.' % (Path(out).name, miss)); return False
    wd = WORK / Path(out).stem
    wd.mkdir(parents=True, exist_ok=True)
    mans = [json.load(open(WORK / ('part%d' % n) / 'manifest.json')) for n in parts]
    Ns = [m['frames'] for m in mans]
    offsets = [sum(Ns[:i]) / FPS for i in range(len(parts))]
    files = [final_path(n) for n in parts]
    total = sum(Ns) / FPS
    if endhold:
        files.append(endhold_clip(final_path(parts[-1]), wd / 'endhold.mp4'))
        total += fr(END_HOLD) / FPS
    lst = wd / 'list.txt'
    lst.write_text(''.join("file '%s'\n" % Path(f).as_posix() for f in files), encoding='utf-8')
    # one continuous audio track from the same sources the parts used, each exactly as long as its part's video
    ins, g = [], []
    for i, m in enumerate(mans):
        ins += ['-i', m['audio']]
        g.append('[%d:a]aresample=48000,apad,atrim=end=%s,asetpts=PTS-STARTPTS[a%d]' % (i, tsec(m['frames']), i))
    g.append(''.join('[a%d]' % i for i in range(len(mans))) + 'concat=n=%d:v=0:a=1[ac]' % len(mans))
    if endhold:
        g.append('[ac]apad,atrim=end=%.6f,afade=t=out:st=%.6f:d=1.5[aout]' % (total, total - fr(END_HOLD) / FPS))
    else:
        g.append('[ac]anull[aout]')
    aout = wd / 'audio.m4a'
    asig = dict(srcs=[sig(m['audio']) for m in mans], Ns=Ns, endhold=endhold)
    asf = wd / 'audio.json'
    if not aout.exists() or not asf.exists() or json.load(open(asf)) != asig:
        tmp = atomic_out(aout)
        ff(*ins, '-filter_complex', ';'.join(g), '-map', '[aout]', *AENC, tmp)
        finish(tmp, aout); json.dump(asig, open(asf, 'w'))
    chapters = chapter_list(parts, offsets)
    meta = wd / 'chapters.ffmeta'
    write_ffmeta(meta, title, chapters, total)
    write_chapters_txt(Path(out).with_name(Path(out).stem + '_chapters.txt'), chapters, total)
    write_srt(Path(out).with_suffix('.srt'), parts, offsets)
    tmp = atomic_out(out)
    ff('-f', 'concat', '-safe', '0', '-i', lst, '-i', aout, '-i', meta, '-map', '0:v', '-map', '1:a', '-map_metadata', '2',
       '-map_chapters', '2', '-c', 'copy', *(['-movflags', '+faststart'] if faststart else []), tmp)
    finish(tmp, out)
    j, vs, as_ = probe(out)
    log('%s: DONE  %.3f s video, %.3f s audio, %d chapters (+ _chapters.txt, .srt)' % (
        Path(out).name, float(vs['duration']), float(as_['duration']), len(j.get('chapters', []))))
    return True


def cmd_act(a):
    A = a.a
    parts = [3 * A - 2, 3 * A - 1, 3 * A]
    join_parts(parts, BIG / ('M01_act%d.mp4' % A), 'M01 Act %d \u00b7 %s \u2014 %s' % (A, ACT_NAMES[A], TITLE), endhold=(A == 3))


def cmd_master(a):
    join_parts(list(range(1, 10)), BIG / 'M01_master.mp4', 'M01 \u00b7 ' + TITLE, endhold=True, faststart=not a.no_faststart)


# --------------------------------------------------------------------------------------------------------------- cuts
CUT_GROUPS = [  # (segments, working title) - 15 cuts of three consecutive segments at segment edges (~5.3-6.0 min each)
    ([1, 2, 3], 'Plot to keys in one view, then choosing and sizing your plot'),
    ([4, 5, 6], 'Land papers in Karnataka: title deeds, khata and the encumbrance check'),
    ([7, 8, 9], 'Land use and conversion, soil test and survey, and how to think about budget'),
    ([10, 11, 12], 'Home loan stages, who does what on your team, and room layout basics'),
    ([13, 14, 15], 'Drawings, plan approval and the checklist before you break ground'),
    ([16, 17, 18], 'Choosing a contract, comparing quotes and setting a payment schedule'),
    ([19, 20, 21], 'Materials, site setup and monsoon timing, then excavation and footings'),
    ([22, 23, 24], 'Steel, concrete and the plinth: what to check before it is covered'),
    ([25, 26, 27], 'Columns, slab day and curing: the checks that matter'),
    ([28, 29, 30], 'Walls, lintels and stairs, and engineer vs supervisor'),
    ([31, 32, 33], 'Wiring, plumbing and plaster: plan it before the walls close'),
    ([34, 35, 36], 'Waterproofing, doors and windows, and the flooring tap test'),
    ([37, 38, 39], 'Kitchen, bathrooms and paint: finishing without regrets'),
    ([40, 41, 42], 'Compound wall, water storage and the snag list before handover'),
    ([43, 44, 45], 'Final payments, the papers to keep, your first monsoon and the ten rules'),
]
CUT_PUBLISH = {2, 5, 6, 8, 9, 11, 12, 13, 14, 15}
PART_PUBLISH = {1, 2, 4, 5, 6, 9}


def make_cuts_plan():
    T = seg_titles()
    cuts = []
    for i, (segs, title) in enumerate(CUT_GROUPS, 1):
        pieces = []
        for k in segs:
            n = seg_part(k)
            ls = lines_of(k)
            s = [x for kk, x in secs(n) if kk == k][0]
            e = min(ls[-1]['end'] + 0.8, seg_end(n, k))
            if pieces and pieces[-1]['part'] == n:
                pieces[-1]['t1'] = round(e, 3); pieces[-1]['segments'].append(k)
            else:
                pieces.append(dict(part=n, t0=round(s, 3), t1=round(e, 3), segments=[k]))
        dur = sum(p['t1'] - p['t0'] for p in pieces)
        disc = sorted({disclaimer(k) for k in segs if disclaimer(k)})
        needs_fact = bool(re.search(r'\d', title))
        desc = ('From the BNB guide "%s": %s. Education only, no prices or rates. %s'
                % (TITLE, '; '.join(T[k] for k in segs), ' '.join(disc))).strip()
        cuts.append(dict(id='c%02d' % i, publish=i in CUT_PUBLISH, segments=segs,
                         title=title + (' [VERIFY]' if needs_fact else ''), description=desc,
                         chapters=[dict(segment=k, title=T[k]) for k in segs], pieces=pieces,
                         duration_s=round(dur, 1), intro_card_s=2.5, outro_card_s=5.0,
                         out='cuts/M01_%s.mp4' % ('c%02d' % i)))
    parts = []
    for n in range(1, 10):
        segs = [k for k, _ in secs(n)]
        parts.append(dict(id='part%d' % n, publish=n in PART_PUBLISH, segments=segs,
                          title='%s \u00b7 Part %d: %s' % (TITLE, n, ', '.join(T[k] for k in segs[:2]) + ' and more'),
                          out='parts_publish/M01_part%d_yt.mp4' % n, end_hold_s=END_HOLD))
    plan = dict(note=('PROPOSAL - edit freely, then rerun `cuts`. publish=true marks the 6 parts / 10 cuts proposed for upload. '
                      'Titles carry no numbers; anything that needs a fact is marked [VERIFY]. Cut boundaries are segment '
                      'edges from timing.json (start = segment start, end = last narration line + 0.8 s).'),
                rationale=dict(parts='publish parts whose opening segment is a strong standalone search topic; parts 3, 7 and 8 '
                                     'are covered by cuts c05, c11-c13.',
                               cuts='publish the cuts that answer one clear question (papers, approval, contracts, structure '
                                    'checks, services, finishing, handover); c01, c03, c04, c07, c10 are mixed-topic.'),
                parts=parts, cuts=cuts)
    return plan


def cmd_cuts(a):
    pp = FINAL / 'CUTS_PLAN.json'
    if a.replan or not pp.exists():
        json.dump(make_cuts_plan(), open(pp, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
        log('wrote %s' % pp)
    if a.plan or a.replan:
        return
    plan = json.load(open(pp, encoding='utf-8'))
    only = set(a.only.split(',')) if a.only else None
    if a.parts or (only and any(x.startswith('part') for x in only)):
        (FINAL / 'parts_publish').mkdir(exist_ok=True)
        for P in plan['parts']:
            n = int(P['id'][4:])
            if only and P['id'] not in only:
                continue
            if not final_path(n).exists():
                log('%s: needs final\\M01_part%d.mp4 - skip' % (P['id'], n)); continue
            if elapsed() > BUDGET - 120:
                log('budget reached - rerun'); return
            wd = WORK / ('pub_part%d' % n); wd.mkdir(exist_ok=True)
            hold = endhold_clip(final_path(n), wd / 'endhold.mp4', P.get('end_hold_s', END_HOLD))
            N = vframes(probe(final_path(n))[1])
            total = N / FPS + fr(END_HOLD) / FPS
            ch = chapter_list([n], [0.0])
            write_ffmeta(wd / 'ch.ffmeta', P['title'], ch, total)
            write_chapters_txt(FINAL / 'parts_publish' / ('M01_part%d_chapters.txt' % n), ch, total)
            write_srt(FINAL / 'parts_publish' / ('M01_part%d_yt.srt' % n), [n], [0.0])
            lst = wd / 'list.txt'
            lst.write_text("file '%s'\nfile '%s'\n" % (final_path(n).as_posix(), Path(hold).as_posix()), encoding='utf-8')
            out = FINAL / P['out']
            tmp = atomic_out(out)
            ff('-f', 'concat', '-safe', '0', '-i', lst, '-i', wd / 'ch.ffmeta', '-map', '0', '-map_metadata', '1', '-map_chapters', '1',
               '-c', 'copy', '-movflags', '+faststart', tmp)
            finish(tmp, out)
            log('%s: DONE %s' % (P['id'], out))
        if a.parts:
            return
    (FINAL / 'cuts').mkdir(exist_ok=True)
    for C in plan['cuts']:
        if only and C['id'] not in only:
            continue
        out = FINAL / C['out']
        cs = dict(c=C, srcs=[sig(final_path(p['part'])) if not a.draft else sig(table_path(p['part'])) for p in C['pieces']], crf=CRF)
        if a.draft:
            cs['auds'] = [sig(audio_source(p['part'])[0]) for p in C['pieces']]
        sf = WORK / ('cut_%s.json' % C['id'])
        if out.exists() and sf.exists() and json.load(open(sf, encoding='utf-8')) == cs:
            continue
        srcs = []
        for p in C['pieces']:
            src = final_path(p['part']) if not a.draft else table_path(p['part'])
            srcs.append(src if src.exists() else None)
        if None in srcs:
            log('%s: waiting on %s - skip' % (C['id'], ', '.join('part%d' % p['part'] for p, s in zip(C['pieces'], srcs) if s is None)))
            continue
        est = 30 + sum(p['t1'] - p['t0'] for p in C['pieces']) * 0.6
        if elapsed() + est > BUDGET:
            log('budget reached before %s - rerun `cuts` to continue' % C['id']); return
        build_cut(C, srcs, out, draft=a.draft)
        json.dump(cs, open(sf, 'w', encoding='utf-8'))


def build_cut(C, srcs, out, draft=False):
    wd = WORK / ('cut_' + C['id']); wd.mkdir(parents=True, exist_ok=True)
    T = seg_titles()
    intro = make_card(wd / 'intro.png', C['title'].replace(' [VERIFY]', ''), kicker='BNB \u00b7 ' + TITLE,
                      foot='Education only \u00b7 no prices or rates')
    outro = make_card(wd / 'outro.png', 'Watch the full guide', kicker='BNB \u00b7 BUYNBUILD',
                      sub=TITLE + '. ' + ' '.join(sorted({disclaimer(k) for k in C['segments'] if disclaimer(k)})),
                      foot='Education only \u00b7 no prices or rates')
    ci, co = C.get('intro_card_s', 2.5), C.get('outro_card_s', 5.0)
    ins = ['-loop', '1', '-framerate', FPS, '-t', ci, '-i', intro, '-loop', '1', '-framerate', FPS, '-t', co, '-i', outro,
           '-f', 'lavfi', '-t', ci, '-i', 'anullsrc=r=48000:cl=stereo', '-f', 'lavfi', '-t', co, '-i', 'anullsrc=r=48000:cl=stereo']
    g = ['[0:v]%s,fade=t=out:st=%.3f:d=0.4:color=0x0E2440[vi]' % (rgb_chain(), ci - 0.4),
         '[1:v]%s,fade=t=in:st=0:d=0.4:color=0x0E2440,fade=t=out:st=%.3f:d=0.6:color=0x0E2440[vo]' % (rgb_chain(), co - 0.6),
         '[2:a]anull[ai]', '[3:a]anull[ao]']
    seq_v, seq_a = ['[vi]'], ['[ai]']
    kn = 4
    for i, (p, src) in enumerate(zip(C['pieces'], srcs)):
        f0, f1 = fr(p['t0']), fr(p['t1'])
        d = (f1 - f0) / FPS
        ins += ['-threads', str(THREADS), '-ss', tsec(f0), '-t', '%.6f' % d, '-i', src]
        k = ka = kn; kn += 1
        # drafts: take the mastered narration (audio_final, same timeline as timing.json) instead of the table
        # render's embedded track, so a draft sounds like the final part will (fix 2026-12-29)
        asrc = audio_source(p['part'])[0] if draft else None
        if asrc:
            ins += ['-ss', tsec(f0), '-t', '%.6f' % d, '-i', asrc]
            ka = kn; kn += 1
        _, vs, _ = probe(src)
        g.append('[%d:v]%s,trim=end_frame=%d,setpts=PTS-STARTPTS,fade=t=in:st=0:d=0.4:color=0x0E2440,'
                 'fade=t=out:st=%.3f:d=0.4:color=0x0E2440[v%d]' % (k, color_chain(vs), f1 - f0, d - 0.4, i))
        g.append('[%d:a]aresample=48000,apad,atrim=end=%.6f,afade=t=in:d=0.3,afade=t=out:st=%.3f:d=0.4[a%d]' % (ka, d, d - 0.4, i))
        seq_v.append('[v%d]' % i); seq_a.append('[a%d]' % i)
    seq_v.append('[vo]'); seq_a.append('[ao]')
    g.append(''.join(v + a for v, a in zip(seq_v, seq_a)) + 'concat=n=%d:v=1:a=1[v][a]' % len(seq_v))
    tmp = atomic_out(out)
    ff(*ins, '-filter_complex', ';'.join(g), '-filter_complex_threads', str(THREADS), '-map', '[v]', '-map', '[a]',
       *venc(), *AENC, '-movflags', '+faststart', '-metadata', 'title=' + C['title'], tmp)
    finish(tmp, out)
    # chapter text for the description (times inside the cut)
    t, L = ci, []
    for p in C['pieces']:
        for k in p['segments']:
            n = p['part']; s = [x for kk, x in secs(n) if kk == k][0]
            L.append('%s %s' % (fmt_ts(0 if not L else t + (s - p['t0'])), T[k]))
        t += p['t1'] - p['t0']
    Path(out).with_name(Path(out).stem + '_description.txt').write_text(
        C['title'] + '\n\n' + C['description'] + '\n\n' + '\n'.join(L) + '\n', encoding='utf-8')
    log('%s: DONE %s%s' % (C['id'], out, ' (DRAFT from table renders)' if draft else ''))


# ------------------------------------------------------------------------------------------------------------- shorts
HOOK_WORDS = re.compile(r"\b(mistake|never|always|don't|do not|check|ask|before|why|what|who|how|most|wrong|risk|must|"
                        r"rule|warning|watch|careful|myth|cheap|quietly|first|last)\b|\?", re.I)
WEAK_START = re.compile(r"^(and|but|so|that|this|these|those|it|they|then|also|here|now)\b", re.I)
STOP = set('the a an and or of to in on for is are be it this that with you your at as by from what who how do does not '
           'any one can will just only more most than then they them their there here have has was were its into'.split())


def toks(s):
    return {w for w in re.findall(r"[a-z]+", s.lower()) if w not in STOP and len(w) > 2}


def make_shorts_plan(target=120):
    beats = json.load(open(BEATS, encoding='utf-8')) if BEATS.exists() else []
    bys = {}
    for b in beats:
        bys.setdefault(int(b['id'][1:3]), []).append(b)
    T = seg_titles()
    picked = []
    for k in range(1, 46):
        n = seg_part(k)
        if timing(n) is None:
            continue
        ls = lines_of(k)
        cands = []
        for i in range(len(ls)):
            for j in range(i, len(ls)):
                t0 = ls[i]['start'] - 0.25
                t1 = min(ls[j]['end'] + 0.6, (ls[j + 1]['start'] - 0.05) if j + 1 < len(ls) else ls[j]['end'] + 0.6)
                d = t1 - t0
                if d < 30:
                    continue
                if d > 58:
                    break
                text = ' '.join(L['text'] for L in ls[i:j + 1])
                sc = 0.0
                sc += 2.0 * len(HOOK_WORDS.findall(ls[i]['text']))
                sc += 0.5 * min(6, len(HOOK_WORDS.findall(text)))
                sc -= 3.0 if WEAK_START.match(ls[i]['text']) else 0
                sc += 1.5 if i == 0 else 0                       # station opening = natural start
                sc += 1.0 if ls[j]['text'].rstrip().endswith(('.', '!')) else -1
                sc -= abs(d - 44) / 8.0                           # sweet spot ~ 44 s
                bb = max(bys.get(k, []), key=lambda b: len(toks(b['hook'] + ' ' + b['desc']) & toks(text)), default=None)
                ov = len(toks(bb['hook'] + ' ' + bb['desc']) & toks(text)) if bb else 0
                sc += min(3, ov) * 0.8
                cands.append((sc, i, j, t0, t1, text))
        cands.sort(key=lambda c: -c[0])
        chosen = []
        for c in cands:   # different starting idea per short; up to 35 % shared narration allowed inside a station
            ok = True
            for o in chosen:
                shared = max(0.0, min(c[4], o[4]) - max(c[3], o[3]))
                if c[1] == o[1] or shared > 0.35 * min(c[4] - c[3], o[4] - o[3]):
                    ok = False; break
            if ok:
                chosen.append(c)
            if len(chosen) == 4:
                break
        for c in chosen:
            picked.append((k, n) + c)
    # keep the best ~target, at least the top one of every segment
    best_per_seg = {}
    for p in picked:
        if p[0] not in best_per_seg or p[2] > best_per_seg[p[0]][2]:
            best_per_seg[p[0]] = p
    rest = sorted([p for p in picked if best_per_seg[p[0]] is not p], key=lambda p: -p[2])
    final = list(best_per_seg.values()) + rest[:max(0, target - len(best_per_seg))]
    final.sort(key=lambda p: (p[0], p[6]))
    shorts, used = [], set()
    for idx, (k, n, sc, i, j, t0, t1, text) in enumerate(final, 1):
        cand = sorted(bys.get(k, []), key=lambda b: -len(toks(b['hook'] + ' ' + b['desc']) & toks(text)))
        beat = next((b for b in cand if b['id'] not in used and len(toks(b['hook'] + ' ' + b['desc']) & toks(text)) >= 2), None)
        if beat:
            used.add(beat['id'])
            hook = beat['hook'].strip('\u201c\u201d"')
            desc = beat['desc'][:1].upper() + beat['desc'][1:]
            if not desc.endswith(('.', '?', '!')):
                desc += '.'
        else:
            first = timing(n)['lines'] and lines_of(k)[i]['text']
            hook = first if len(first) <= 60 else first[:57].rsplit(' ', 1)[0] + '\u2026'
            desc = T[k] + '.'
        disc = disclaimer(k)
        flag = bool(re.search(r'\d', hook + desc + text))
        sid = 'sh%03d_S%02d' % (idx, k)
        shorts.append(dict(id=sid, segment=k, part=n, segment_title=T[k], t0=round(t0, 3), t1=round(t1, 3),
                           duration_s=round(t1 - t0, 1), lines=[L['id'] for L in lines_of(k)[i:j + 1]],
                           hook=hook + (' [VERIFY]' if flag else ''), beat=beat['id'] if beat else None,
                           title=(hook + ' #Shorts') + (' [VERIFY]' if flag else ''),
                           description=('%s %s From the BNB guide "%s". Education only.%s' % (
                               hook if hook.endswith(('.', '?', '!')) else hook + '.', desc, TITLE, (' ' + disc) if disc else '')).strip(),
                           score=round(sc, 2), mode='pad', out='shorts/%s.mp4' % sid))
    return dict(note=('PROPOSAL - %d vertical shorts (1080x1920, 30-58 s) cut at narration-line boundaries inside one segment '
                      '(station). Hooks come from M01\\assets\\shorts_beats.json when the beat matches the window text, else '
                      'the first narration line. mode: pad (whole 16:9 frame on a blurred navy background) or crop '
                      '(centre crop, set crop_x 0..1). Edit freely; rerun `shorts --only ids` to encode.') % len(shorts),
                shorts=shorts)


def ass_escape(s):
    return s.replace('\\', '/').replace('{', '(').replace('}', ')')


def ass_color(hexc):
    h = hexc.lstrip('#')
    return '&H00%s%s%s&' % (h[4:6], h[2:4], h[0:2])


def write_short_ass(path, S, words):
    font = 'BNB Inter ExtraBold'
    head = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1080', 'PlayResY: 1920', 'WrapStyle: 0', 'ScaledBorderAndShadow: yes', '',
            '[V4+ Styles]',
            'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, '
            'StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
            'Style: Cap,%s,92,&H00FFFFFF,&H00FFFFFF,&H0040240E,&H00000000,0,0,0,0,100,100,0,0,1,7,0,5,70,70,0,1' % font,
            'Style: Hook,%s,74,&H00FFFFFF,&H00FFFFFF,&H0040240E,&H00000000,0,0,0,0,100,100,0,0,1,5,0,8,80,80,250,1' % font,
            'Style: Tag,%s,34,&H00064BEF,&H00064BEF,&H0040240E,&H00000000,0,0,0,0,100,100,3,0,1,3,0,8,80,80,170,1' % font,
            '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
    dur = S['t1'] - S['t0']

    def at(t):
        t = max(0.0, t); cs = int(round(t * 100))
        return '%d:%02d:%02d.%02d' % (cs // 360000, cs // 6000 % 60, cs // 100 % 60, cs % 100)
    ev = ['Dialogue: 0,%s,%s,Tag,,0,0,0,,BNB \u00b7 %s' % (at(0), at(dur), ass_escape(S['segment_title'].upper())),
          'Dialogue: 0,%s,%s,Hook,,0,0,0,,{\\fad(250,0)}%s' % (at(0), at(dur), ass_escape(S['hook'].replace(' [VERIFY]', '')))]
    # caption groups: <= 3 words / 20 chars, break on punctuation and pauses
    groups, cur = [], []
    for w in words:
        if cur and (len(cur) >= 3 or len(' '.join(x['w'] for x in cur + [w])) > 20 or w['s'] - cur[-1]['e'] > 0.45
                    or cur[-1]['w'].endswith(('.', ',', '?', '!', ':', ';'))):
            groups.append(cur); cur = []
        cur.append(w)
    if cur:
        groups.append(cur)
    on, off = ass_color(ORANGE), ass_color(WHITE)
    for gi, gw in enumerate(groups):
        g_end = min(groups[gi + 1][0]['s'] if gi + 1 < len(groups) else gw[-1]['e'] + 0.4, gw[-1]['e'] + 0.6)
        for wi, w in enumerate(gw):
            ws = w['s'] if wi else gw[0]['s']
            we = gw[wi + 1]['s'] if wi + 1 < len(gw) else g_end
            txt = ' '.join(('{\\c%s}%s{\\c%s}' % (on, ass_escape(x['w']), off)) if xi == wi else ass_escape(x['w'])
                           for xi, x in enumerate(gw))
            ev.append('Dialogue: 1,%s,%s,Cap,,0,0,0,,{\\pos(540,1480)}%s' % (at(ws), at(we), txt))
    Path(path).write_text('\n'.join(head + ev) + '\n', encoding='utf-8-sig')


def cmd_shorts(a):
    pp = FINAL / 'SHORTS_PLAN.json'
    if a.replan or not pp.exists():
        json.dump(make_shorts_plan(), open(pp, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
        log('wrote %s' % pp)
    if a.plan or a.replan:
        return
    plan = json.load(open(pp, encoding='utf-8'))
    only = set(a.only.split(',')) if a.only else None
    sd = FINAL / 'shorts'; sd.mkdir(exist_ok=True)
    wd = WORK / 'shorts'; wd.mkdir(parents=True, exist_ok=True)
    fd = wd / 'fonts'; fd.mkdir(exist_ok=True)
    fnt = ensure_fonts()
    if not (fd / fnt.name).exists():
        shutil.copy(fnt, fd / fnt.name)
    built = 0
    for S in plan['shorts']:
        if only and S['id'] not in only:
            continue
        if not only and a.max and built >= a.max:
            break
        out = FINAL / S['out']
        src = final_path(S['part'])
        draft = False
        if not src.exists():
            if not a.draft:
                if only:
                    log('%s: needs final\\M01_part%d.mp4 (or use --draft to cut from the table render) - skip' % (S['id'], S['part']))
                continue
            src, draft = table_path(S['part']), True
            if not src.exists():
                log('%s: no source for part %d - skip' % (S['id'], S['part'])); continue
        # drafts: mastered narration (audio_final) instead of the table render's embedded track (fix 2026-12-29)
        asrc = audio_source(S['part'])[0] if draft else None
        ss = dict(s=S, src=sig(src), crf=CRF, v=2)
        if asrc:
            ss['aud'] = sig(asrc)
        sf = wd / (S['id'] + '.json')
        if out.exists() and sf.exists() and json.load(open(sf, encoding='utf-8')) == ss:
            continue
        if elapsed() + 45 > BUDGET:
            log('budget reached - rerun `shorts` to continue'); return
        n, t0, t1 = S['part'], S['t0'], S['t1']
        f0, f1 = fr(t0), fr(t1)
        d = (f1 - f0) / FPS
        words = [dict(w=w['w'], s=w['s'] - t0, e=w['e'] - t0) for L in timing(n)['lines'] if L['id'] in S['lines'] for w in L['words']]
        ass = wd / (S['id'] + '.ass')
        write_short_ass(ass, S, words)
        _, vs, _ = probe(src)
        cc = color_chain(vs)
        if S.get('mode', 'pad') == 'crop':
            cx = float(S.get('crop_x', 0.5))
            v = ('[0:v]%s,crop=608:1080:%d:0,scale=1080:1920:flags=lanczos,setsar=1[base]' % (cc, int((1920 - 608) * cx)))
        else:
            v = ('[0:v]%s,crop=1920:944:0:0,split[a][b];'
                 '[a]crop=1062:944:429:0,scale=270:240,boxblur=12:2,scale=1080:1920,eq=brightness=-0.12:saturation=0.8[bg];'
                 '[b]scale=1080:531:flags=lanczos[fg];[bg][fg]overlay=0:700[base]' % cc)
        g = v + (';[base]ass=%s:fontsdir=fonts,fade=t=in:st=0:d=0.3:color=0x0E2440,fade=t=out:st=%.3f:d=0.4:color=0x0E2440,format=yuv420p[v];'
                 '[%s]aresample=48000,apad,atrim=end=%.6f,afade=t=in:d=0.15,afade=t=out:st=%.3f:d=0.4[a]') % (
            ass.name, d - 0.4, '1:a' if asrc else '0:a', d, d - 0.4)
        ains = ['-ss', tsec(f0), '-t', '%.6f' % d, '-i', asrc] if asrc else []
        tmp = atomic_out(out)
        t1s = time.time()
        ff('-threads', str(THREADS), '-ss', tsec(f0), '-t', '%.6f' % d, '-i', src, *ains, '-filter_complex', g,
           '-filter_complex_threads', str(THREADS), '-map', '[v]', '-map', '[a]', '-frames:v', f1 - f0,
           *venc('18'), *AENC, '-movflags', '+faststart', '-metadata', 'title=' + S['title'], tmp, cwd=wd)
        finish(tmp, out)
        json.dump(ss, open(sf, 'w', encoding='utf-8'))
        built += 1
        log('%s: DONE %.1f s in %.0f s%s' % (S['id'], d, time.time() - t1s, ' (DRAFT from table render)' if draft else ''))


# -------------------------------------------------------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest='cmd', required=True)
    p = sp.add_parser('part'); p.add_argument('n', type=int, nargs='+'); p.add_argument('--placeholders', action='store_true')
    p.add_argument('--force', action='store_true'); p.set_defaults(f=cmd_part)
    p = sp.add_parser('test'); p.add_argument('--force', action='store_true'); p.set_defaults(f=cmd_test)
    p = sp.add_parser('act'); p.add_argument('a', type=int, choices=[1, 2, 3]); p.set_defaults(f=cmd_act)
    p = sp.add_parser('master'); p.add_argument('--no-faststart', action='store_true'); p.set_defaults(f=cmd_master)
    for name, fn in (('cuts', cmd_cuts), ('shorts', cmd_shorts)):
        p = sp.add_parser(name); p.add_argument('--plan', action='store_true'); p.add_argument('--replan', action='store_true')
        p.add_argument('--only'); p.add_argument('--draft', action='store_true'); p.set_defaults(f=fn)
        if name == 'cuts':
            p.add_argument('--parts', action='store_true')
        else:
            p.add_argument('--max', type=int, default=0)
    p = sp.add_parser('check'); p.add_argument('n', nargs='*'); p.add_argument('--deep', action='store_true'); p.set_defaults(f=cmd_check)
    a = ap.parse_args()
    FINAL.mkdir(parents=True, exist_ok=True); WORK.mkdir(parents=True, exist_ok=True)
    log('=== assemble.py %s  (threads=%d crf=%s preset=%s budget=%ds)' % (' '.join(sys.argv[1:]), THREADS, CRF, PRESET, BUDGET))
    a.f(a)
    log('(%.0f s)' % elapsed())


if __name__ == '__main__':
    main()
