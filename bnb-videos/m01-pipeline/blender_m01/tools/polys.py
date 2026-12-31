import bpy, os, sys
sys.path.insert(0, r'F:\Users\Dell-PC\Downloads\Desktop\bnb\blender_m01\scripts')
import cine as C
for aid in sorted(os.listdir(C.MODELDIR)):
    try:
        objs = C.model(aid)
        tris = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in objs)
        dims = [tuple(round(v, 2) for v in o.dimensions) for o in objs][:3]
        print('POLY', aid, len(objs), 'tris', tris, [o.name for o in objs][:4], dims)
    except Exception as e: print('POLY', aid, 'ERR', e)
