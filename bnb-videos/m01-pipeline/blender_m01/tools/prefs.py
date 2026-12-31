import bpy
s = bpy.context.preferences.system
print([p.identifier for p in s.bl_rna.properties if 'shader' in p.identifier.lower() or 'compil' in p.identifier.lower()])
