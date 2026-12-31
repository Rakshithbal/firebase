# print the decompressed header of zstd .blend files (to find files saved by a newer Blender)
import sys, os, glob
try:
    import zstandard
except Exception as e:
    print('HDR no zstandard', e); zstandard = None
D = r'F:\Users\Dell-PC\Downloads\Desktop\bnb\assets\models_hi'
for f in sorted(glob.glob(os.path.join(D, '*', '*.blend'))):
    raw = open(f, 'rb').read(1 << 16)
    h = raw[:17]
    if raw[:4] == b'\x28\xb5\x2f\xfd' and zstandard:
        try:
            with open(f, 'rb') as fh:
                r = zstandard.ZstdDecompressor().stream_reader(fh); h = r.read(17)
        except Exception as e: h = ('ERR %s' % e).encode()
    print('HDR', os.path.basename(os.path.dirname(f)), h)
