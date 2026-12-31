# BNB M01 cinematic shots · entry point.
# Shot ids: op01..op09, seg_S01..seg_S45 (the long shots.py names such as op01_coldopen also work).
#   validate (CPU only, no rendering):
#     blender.exe -b --factory-startup -P scripts/run.py -- --shot op01 --build-only [--save-blend PATH]
#   render (GPU; resumes from the last finished frame, stops before the deadline; writes out/<id>/NNNN.png):
#     blender.exe -b --factory-startup -P scripts/run.py -- --shot op01 --render --max-seconds 540
#   options: --engine eevee|cycles (default cycles)  --samples N  --noise 0.01  --res 100  --frames a-b
#            --denoiser oidn|oidn-gpu|optix  --haze mist|volume|off  --texbudget MB  --hdri-swap off  --ev-bias S
#   legacy:  blender.exe -b -P scripts/run.py -f 60 -- --shot op01 --engine eevee     (Blender's own -f / -a render)
import os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cine as C
import shots
name = C.resolve_shot(C.arg('--shot', 'op01'), shots.SHOTS)
sh = shots.build(name)
if C.flag('--build-only') or C.flag('--report') or not C.flag('--render'):
    C.build_report(sh)
    p = C.arg('--save-blend')
    if p:
        import bpy
        os.makedirs(os.path.dirname(os.path.abspath(p)), exist_ok=True)
        bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(p), compress=True)
        print('BNB saved', p)
    print('BNB BUILD OK', sh.id, flush=True)
if C.flag('--render'):
    rem = C.render_loop(sh)
    print('BNB RENDER EXIT', sh.id, 'remaining', rem, flush=True)
