import bpy, os
D = r'F:\Users\Dell-PC\Downloads\Desktop\bnb\assets\models'
for aid in ('jacaranda_tree','tree_small_02','island_tree_01','island_tree_02','sand_rocks_small_01','grass_medium_01','shrub_01'):
    d = os.path.join(D, aid); fn = [f for f in os.listdir(d) if f.endswith('.blend')][0]
    with bpy.data.libraries.load(os.path.join(d, fn), link=False) as (s, t):
        t.objects = list(s.objects)
    for o in t.objects:
        if o and o.type == 'MESH':
            tr = sum(len(p.vertices) - 2 for p in o.data.polygons)
            print('LOD', aid, o.name, tr, [m.type for m in o.modifiers], len(o.particle_systems), o.parent.name if o.parent else '-', o.hide_render)
