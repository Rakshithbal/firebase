# render one still per "shot:frame" in a single Blender process: blender -b -P testframes.py -- op01_coldopen:60 seg_S08:90
import sys, importlib, traceback, time, os
sys.path.insert(0, r'F:\Users\Dell-PC\Downloads\Desktop\bnb\blender_m01\scripts')
OUT = r'F:\Users\Dell-PC\Downloads\Desktop\bnb\blender_m01\test'
items = [a for a in sys.argv[sys.argv.index('--') + 1:] if ':' in a]
extra = [a for a in sys.argv[sys.argv.index('--') + 1:] if ':' not in a]
import bpy
for it in items:
    n, f = it.split(':'); f = int(f); t = time.time()
    try:
        for mod in ('cine', 'envs', 'shots'):
            if mod in sys.modules: importlib.reload(sys.modules[mod])
            else: importlib.import_module(mod)
        sys.argv = sys.argv[:sys.argv.index('--') + 1] + ['--out', os.path.join(OUT, 'tmp')] + extra
        C = sys.modules['cine']; importlib.reload(C) if False else None
        sys.modules['shots'].build(n)
        sc = bpy.context.scene; sc.frame_set(f)
        path = os.path.join(OUT, '%s_%04d.png' % (n, f)); sc.render.filepath = path
        t1 = time.time()
        bpy.ops.render.render(write_still=True)
        sys.modules['cine'].post_file(path, f)
        print('TEST OK', n, f, 'build %.1fs render %.1fs' % (t1 - t, time.time() - t1), path, flush=True)
    except Exception:
        print('TEST FAIL', n); traceback.print_exc()
