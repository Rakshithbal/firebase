import json,os,re,sys
R,d=sys.argv[1],sys.argv[2]
sc=''.join(open('scripts/'+f).read()+'\n' for f in ('BNB_Reels_R61-R120_scripts.md','BNB_Reels_R121-R180_scripts.md','BNB_Reels_R181-R240_scripts.md'))
sec=re.search(r'## '+R+r' ·.*?(?=\n## R|\Z)',sc,re.S).group(0)
L=[{"id":m.group(1),"text":m.group(2).strip()} for m in re.finditer(r'^\| (L\d\d) \| (.*?) \|',sec,re.M)]
H=[{"id":m.group(1),"text":m.group(3).strip()} for m in re.finditer(r'^\| (L\d\d) \| (.*?) \| (.*?) \|',sec,re.M)]
os.makedirs(d+'/out',exist_ok=True); os.makedirs(d+'/audio',exist_ok=True)
json.dump(L,open(d+'/lines.json','w'),indent=1,ensure_ascii=False); json.dump(H,open(d+'/lines_hi.json','w'),indent=1,ensure_ascii=False)
print(len(L))
