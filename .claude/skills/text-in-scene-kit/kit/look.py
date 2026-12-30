"""Contact sheet from a finished video: python look.py X9 0,1,2 [width]"""
import cv2,sys,numpy as np
c=cv2.VideoCapture(f'out/{sys.argv[1]}.mp4'); w=int(sys.argv[3]) if len(sys.argv)>3 else 360; o=[]
for t in sys.argv[2].split(','): c.set(1,round(float(t)*30)); o.append(cv2.resize(c.read()[1],(w,w*16//9),interpolation=3))
h=(len(o)+1)//2 if len(o)>6 else len(o); o+=[o[-1]*0]*(-len(o)%h); cv2.imwrite(f'out/look_{sys.argv[1]}.jpg',np.vstack([np.hstack(o[i:i+h]) for i in range(0,len(o),h)]))
