# CPU-only: list objects / tris / dimensions / materials / images of models_hi assets (no rendering).
#   blender -b --factory-startup -P tools/inspect_models_hi.py -- id1 id2 ...
import bpy, os, sys
D = r'F:\Users\Dell-PC\Downloads\Desktop\bnb\assets\models_hi'
ids = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sorted(os.listdir(D))
for aid in ids:
    try:
        bpy.ops.wm.read_factory_settings(use_empty=True)
        d = os.path.join(D, aid)
        if not os.path.isdir(d): d = os.path.join(os.path.dirname(D), 'models', aid)
        fn = [f for f in os.listdir(d) if f.endswith('.blend')][0]
        with bpy.data.libraries.load(os.path.join(d, fn), link=False) as (src, dst):
            dst.objects = list(src.objects)
        objs = [o for o in dst.objects if o is not None]
        out = []
        for o in objs:
            if o.type != 'MESH': out.append('%s(%s)' % (o.name, o.type)); continue
            tris = sum(len(p.vertices) - 2 for p in o.data.polygons)
            out.append('%s tris=%d dim=(%.2f,%.2f,%.2f) mats=%s' % (o.name, tris, *o.dimensions, [m.name for m in o.data.materials if m]))
        ims = sorted(set(os.path.basename(i.filepath) for i in bpy.data.images))
        print('MODEL', aid, '|', ' ; '.join(out), '| images', ims)
    except Exception as e:
        print('MODEL', aid, 'ERR', e)
