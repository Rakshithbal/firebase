"""Commit the M01 pipeline scripts + docs (no media) onto origin/ccr-9834b4be-twc5oq without touching the
checkout's working tree or index. Usage: python commit_pipeline.py [--dry] """
import os, subprocess, sys, tempfile
BNB = r'F:\Users\Dell-PC\Downloads\Desktop\bnb'
REPO = os.path.join(BNB, 'bnb-kit-y10')
BRANCH = 'ccr-9834b4be-twc5oq'
DEST = 'bnb-videos/m01-pipeline'
OK_EXT = {'.py', '.sh', '.md', '.txt', '.json', '.bat', '.mjs', '.js', '.xlsx', '.srt'}
SKIP_DIR = {'__pycache__', 'out', 'cache', 'preview', 'stills', 'test', 'tmp_val_scripts', 'tmp_shotlist', '_work',
            'sfx', 'qc', 'start_frames', 'node_modules', 'shorts', 'cuts', 'spot'}
SOURCES = [  # (local folder, repo sub-path, recurse)
    (os.path.join(BNB, 'M01'), 'M01', False),
    (os.path.join(BNB, 'M01', 'audio'), 'M01/audio', False),
    (os.path.join(BNB, 'M01', 'final'), 'M01/final', False),
    (r'G:\bnb_overflow\M01_final', 'M01/final', False),
    (os.path.join(BNB, 'blender_m01'), 'blender_m01', False),
    (os.path.join(BNB, 'blender_m01', 'scripts'), 'blender_m01/scripts', False),
    (os.path.join(BNB, 'blender_m01', 'tools'), 'blender_m01/tools', False),
    (os.path.join(BNB, 'FLOW_KIT'), 'FLOW_KIT', False),
    (os.path.join(BNB, 'second_pc'), 'second_pc', False),
]
EXTRA = []  # m01 cue sheets that live inside the repo tree already
for n in range(1, 10):
    EXTRA.append((os.path.join(REPO, 'bnb-videos', 'm01', 'part%d' % n, 'cues_final.json'),
                  'bnb-videos/m01/part%d/cues_final.json' % n))

def git(*a, env=None, inp=None):
    r = subprocess.run(['git', '-C', REPO, *a], capture_output=True, text=True, env=env, input=inp)
    if r.returncode: sys.exit('git %s failed: %s' % (a[0], r.stderr))
    return r.stdout.strip()

files = []
for src, sub, _ in SOURCES:
    if not os.path.isdir(src): continue
    for f in sorted(os.listdir(src)):
        p = os.path.join(src, f)
        if not os.path.isfile(p): continue
        low = f.lower()
        if os.path.splitext(low)[1] not in OK_EXT: continue
        if '.bak' in low or low.endswith('.log') or 'backup' in low: continue
        if os.path.getsize(p) > 3_000_000: continue
        files.append((p, DEST + '/' + sub + '/' + f))
for p, rp in EXTRA:
    if os.path.isfile(p): files.append((p, rp))

total = sum(os.path.getsize(p) for p, _ in files)
for p, rp in files: print('%8d  %s' % (os.path.getsize(p), rp))
print('%d files, %.2f MB' % (len(files), total / 1e6))
if '--dry' in sys.argv: sys.exit(0)

base = git('rev-parse', 'origin/' + BRANCH)
idx = os.path.join(tempfile.gettempdir(), 'bnb_m01_commit.index')
if os.path.exists(idx): os.remove(idx)
env = dict(os.environ, GIT_INDEX_FILE=idx, GIT_NO_LAZY_FETCH='1')
git('read-tree', base, env=env)
for p, rp in files:
    blob = git('hash-object', '-w', p)
    git('update-index', '--add', '--cacheinfo', '100644,%s,%s' % (blob, rp), env=env)
tree = git('write-tree', '--missing-ok', env=env)
msg = open(os.path.join(BNB, 'M01', 'commit_msg.txt'), encoding='utf-8').read()
commit = git('commit-tree', tree, '-p', base, '-F', '-', inp=msg)
os.remove(idx)
print('commit', commit, 'on', base)
open(os.path.join(BNB, 'M01', 'commit_sha.txt'), 'w').write(commit)
