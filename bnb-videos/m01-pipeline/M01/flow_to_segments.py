"""Turn the Google Flow (Veo 3.1) clips into M01 shots that assemble.py picks up.

Segment shots: FLOW_KIT\\out\\SNN.mp4 (S01..S45) -> blender_m01\\out\\seg_SNN.mp4
  - first 6.0 s, exactly 180 frames at 30 fps
  - first shot of each part (S01 S06 S11 S16 S21 S26 S31 S36 S41) fades in from navy over 0.5 s
Openers: FLOW_KIT\\out\\OPNN.mp4 (OP01..OP09) -> blender_m01\\out\\opNN.mp4
  - op01 12.0 s (360 frames), op02-op09 10.0 s (300 frames)
  - the whole 8 s clip is slowed to that length (x1.5 / x1.25) with a frame-blend retime (see RETIME below)
  - every opener fades in from navy over 0.5 s
All shots:
  - 1920x1080 (scaled to cover, centre-cropped if the aspect differs); the Veo watermark sits under the bottom bar
  - the same 2.39:1 letterbox as the Blender shots (black bars 138 px top and bottom, picture y 138..942);
    like the Blender shots, the bars open (slide out of frame) during the final navy wash, late enough that the
    Veo watermark stays covered until the frame is ~95 % navy
  - fade to navy #0E2440 over the last 1.6 s
  - no audio
  - H.264 High yuv420p, BT.709 limited range, tagged BT.709 (assemble.py reads the tags)

assemble.py looks for blender_m01\\out\\seg_SNN.mp4 and opNN.mp4 (shot_path(): SHOTS / (sid + '.mp4'),
SHOTS = blender_m01\\out). An opener of the right length covers the lead-in exactly (no trim, no hold).

RETIME (openers): setpts slows the clip, then ffmpeg's `framerate` filter makes the 30 fps frames by blending
the two nearest source frames. Chosen over minterpolate (motion-compensated) because, tested on the real Flow
op01 clip (blender_m01\\test\\flow_op01.mp4) at x1.5, both look the same on slow camera moves, while
minterpolate's block motion estimation can tear thin strings, peg edges and parallax edges and is ~30x slower;
and over "slow part + freeze": a 2-4 s dead hold before the fade reads as a stopped clip. The prompts ask for
slow moves, so frame-to-frame displacement is small and the blend reads as mild motion blur.

Usage:
  python flow_to_segments.py                  all clips found in FLOW_KIT\\out
  python flow_to_segments.py S07 OP03         only these
  python flow_to_segments.py --force          overwrite an existing output (e.g. a Blender render)
  python flow_to_segments.py --in-dir D --out-dir D   other folders (used for testing)
  python flow_to_segments.py --grade "eq=saturation=0.92"   optional extra ffmpeg filter (colour match)

An existing output is never overwritten without --force, so real Blender renders are safe.
No drawtext is used (it crashes on this PC).
"""
import argparse
import re
import subprocess
import sys
from pathlib import Path

BNB = Path(r'F:\Users\Dell-PC\Downloads\Desktop\bnb')
IN_DIR = BNB / 'FLOW_KIT' / 'out'
OUT_DIR = BNB / 'blender_m01' / 'out'

FPS = 30
W, H = 1920, 1080
BAR = 138                               # 2.39 letterbox: picture area y 138..942
NAVY = '0x0E2440'
FADE_OUT = 1.6
FADE_IN = 0.5
SEG_DUR = 6.0
OP_DUR = {1: 12.0}                      # others 10.0
FIRST_OF_PART = {1, 6, 11, 16, 21, 26, 31, 36, 41}
THREADS = 6


class Shot:
    def __init__(self, kind, n):
        self.kind, self.n = kind, n
        if kind == 'S':
            self.src_name, self.out_name = 'S%02d.mp4' % n, 'seg_S%02d.mp4' % n
            self.dur, self.fade_in = SEG_DUR, n in FIRST_OF_PART
        else:
            self.src_name, self.out_name = 'OP%02d.mp4' % n, 'op%02d.mp4' % n
            self.dur, self.fade_in = OP_DUR.get(n, 10.0), True
        self.frames = int(round(self.dur * FPS))
        self.label = self.src_name[:-4]


def src_duration(p):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                        'stream=duration:format=duration', '-of', 'default=nw=1:nk=1', str(p)],
                       capture_output=True, text=True)
    for v in r.stdout.split():
        try:
            if float(v) > 0:
                return float(v)
        except ValueError:
            pass
    return 8.0


def build_filter(sh, retime=1.0, grade=''):
    """-filter_complex graph: [0:v] -> [v]. Bars are black 1920x138 strips overlaid top and bottom; during the
    wash they slide out of frame (drawbox cannot animate: it evaluates its size once)."""
    t0 = sh.dur - FADE_OUT
    # 0 until the wash, 1 at the last frame. The bars open on an ease-in curve (power 6) so they stay at least
    # 40 px tall until the frame is ~95 % navy: that keeps the Veo watermark (bottom-right, lowest ~36 px at
    # 1080p) hidden through the wash.
    p = "pow(clip((t-%.3f)/%.3f,0,1),6)" % (t0, FADE_OUT)
    if retime > 1.001:
        chain = ['setpts=%.6f*PTS' % retime,
                 'framerate=fps=%d:interp_start=0:interp_end=255:scene=100' % FPS]
    else:
        chain = ['fps=%d' % FPS]
    chain += [
        'scale=%d:%d:force_original_aspect_ratio=increase:flags=lanczos' % (W, H),
        'crop=%d:%d' % (W, H),
        'setsar=1',
        # clone the last frame if a clip is short, then cut to the exact length
        'tpad=stop_mode=clone:stop_duration=%.1f' % sh.dur,
        'trim=end_frame=%d' % sh.frames,
        'setpts=PTS-STARTPTS',
    ]
    if grade:
        chain.append(grade)
    chain.append('format=yuv444p')
    post = ['fade=t=out:st=%.3f:d=%.3f:color=%s' % (t0, FADE_OUT, NAVY)]
    if sh.fade_in:
        post.append('fade=t=in:st=0:d=%.3f:color=%s' % (FADE_IN, NAVY))
    post += ['scale=out_color_matrix=bt709:out_range=tv', 'format=yuv420p',
             'setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv']
    bar = 'color=c=black:s=%dx%d:r=%d:d=%.1f,format=yuv444p' % (W, BAR, FPS, sh.dur)
    return ('[0:v]%s[pic];%s[bt];%s[bb];'
            "[pic][bt]overlay=x=0:y='-%d*%s':eval=frame:eof_action=pass[v1];"
            "[v1][bb]overlay=x=0:y='%d+%d*%s':eval=frame:eof_action=pass,%s[v]"
            % (','.join(chain), bar, bar, BAR, p, H - BAR, BAR, p, ','.join(post)))


def convert(src, dst, sh, grade=''):
    tmp = dst.with_name(dst.stem + '.part.mp4')
    if sh.kind == 'S':
        inp, retime, note = ['-t', '%.3f' % (sh.dur + 0.5), '-i', str(src)], 1.0, ''
    else:
        d = src_duration(src)
        retime = max(1.0, sh.dur / d)
        inp, note = ['-i', str(src)], 'retime %.2fs x%.3f -> %.1fs' % (d, retime, sh.dur)
    cmd = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *inp,
           '-filter_complex', build_filter(sh, retime, grade), '-map', '[v]', '-frames:v', str(sh.frames), '-an',
           '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'veryfast', '-crf', '17',
           '-g', str(2 * FPS), '-r', str(FPS), '-threads', str(THREADS),
           '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
           '-movflags', '+faststart', str(tmp)]
    r = subprocess.run(cmd)
    if r.returncode or not tmp.exists():
        if tmp.exists():
            tmp.unlink()
        return False, note
    tmp.replace(dst)
    return True, note


def probe(p):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-count_frames',
                        '-show_entries', 'stream=width,height,r_frame_rate,nb_read_frames,color_space',
                        '-of', 'csv=p=0', str(p)], capture_output=True, text=True)
    a = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index',
                        '-of', 'csv=p=0', str(p)], capture_output=True, text=True)
    return r.stdout.strip(), bool(a.stdout.strip())


def parse_ids(ids):
    out = []
    for s in ids:
        m = re.fullmatch(r'(OP|S)?(\d{1,2})', s.strip().upper())
        if not m:
            sys.exit('bad shot id: %s (use S07 or OP03)' % s)
        kind, n = (m.group(1) or 'S'), int(m.group(2))
        if (kind == 'S' and not 1 <= n <= 45) or (kind == 'OP' and not 1 <= n <= 9):
            sys.exit('bad shot id: %s' % s)
        out.append(Shot(kind, n))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('shots', nargs='*', help='e.g. S07 OP03 (default: every OPNN.mp4 / SNN.mp4 in the input folder)')
    ap.add_argument('--in-dir', default=str(IN_DIR))
    ap.add_argument('--out-dir', default=str(OUT_DIR))
    ap.add_argument('--force', action='store_true', help='overwrite existing outputs')
    ap.add_argument('--grade', default='', help='optional extra ffmpeg filter, applied before bars and fades')
    a = ap.parse_args()
    ind, outd = Path(a.in_dir), Path(a.out_dir)
    outd.mkdir(parents=True, exist_ok=True)

    if a.shots:
        shots = parse_ids(a.shots)
    else:
        allshots = [Shot('OP', n) for n in range(1, 10)] + [Shot('S', n) for n in range(1, 46)]
        shots = [sh for sh in allshots if (ind / sh.src_name).exists()]
    if not shots:
        print('no clips found in %s (expected OP01.mp4 ... OP09.mp4, S01.mp4 ... S45.mp4)' % ind)
        return

    done, skipped, failed, missing = [], [], [], []
    for sh in shots:
        src, dst = ind / sh.src_name, outd / sh.out_name
        if not src.exists():
            missing.append(sh.label)
            continue
        if dst.exists() and not a.force:
            print('%-4s  skip: %s exists (use --force to overwrite)' % (sh.label, dst))
            skipped.append(sh.label)
            continue
        ok, note = convert(src, dst, sh, a.grade)
        if not ok:
            print('%-4s  FAILED' % sh.label)
            failed.append(sh.label)
            continue
        info, has_audio = probe(dst)
        print('%-4s  -> %s  [%s]%s%s%s' % (sh.label, dst.name, info, '  ' + note if note else '',
                                          '  fade-in' if sh.fade_in else '',
                                          '  WARNING: audio present' if has_audio else ''))
        done.append(sh.label)

    print('\ndone %d, skipped %d, failed %d, missing %d' % (len(done), len(skipped), len(failed), len(missing)))
    if missing:
        print('missing clips: ' + ' '.join(missing))
    if failed:
        sys.exit(1)


if __name__ == '__main__':
    main()
