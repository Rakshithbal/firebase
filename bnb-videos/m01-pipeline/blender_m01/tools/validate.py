import sys, importlib, traceback, time
sys.path.insert(0, r'F:\Users\Dell-PC\Downloads\Desktop\bnb\blender_m01\scripts')
names = sys.argv[sys.argv.index('--') + 1:]
for n in names:
    t = time.time()
    try:
        for mod in ('cine', 'envs', 'shots'):
            if mod in sys.modules: importlib.reload(sys.modules[mod])
            else: importlib.import_module(mod)
        sys.argv = [a for a in sys.argv[:sys.argv.index('--') + 1]] + ['--out', r'F:\Users\Dell-PC\Downloads\Desktop\bnb\blender_m01\test\val']
        sys.modules['shots'].build(n)
        print('VALID OK', n, '%.1fs' % (time.time() - t))
    except Exception:
        print('VALID FAIL', n); traceback.print_exc()
