import os, sys, time, cProfile, pstats
sys.path.insert(0, r'F:\Users\Dell-PC\Downloads\Desktop\bnb\blender_m01\scripts')
import cine as C, shots
pr = cProfile.Profile(); pr.enable()
shots.build(C.arg('--shot', 'op01_coldopen'))
pr.disable(); pstats.Stats(pr).sort_stats('cumulative').print_stats(25)
