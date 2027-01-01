# Cut one recorded batch into clips. Usage: python3 rcut.py K /path/to/raw.mp3
import json,re,subprocess,sys,hashlib,shutil
K=int(sys.argv[1]); src=f'rraw{K}.mp3'; (sys.argv[2]!=src and shutil.copy(sys.argv[2],src))
B=json.load(open('rbatches.json'))[K]
norm=lambda s: s if re.search(r'[.!?]["”’)]*$',s) else s+'.'
split=lambda s: [x.strip() for x in re.findall(r'.*?[.!?…]+["”’)]*(?=\s|$)',norm(s))] or [norm(s)]
err=subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=noise=-40dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
m=re.search(r'Duration: (\d+):(\d+):([\d.]+)',err); dur=int(m[2])*60+float(m[3])
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',err)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',err)]
segs=[];t=0
for a,b in zip(st,en):
  if a-t>0.05: segs.append((t,a))
  t=b
if dur-t>0.05: segs.append((t,dur))
pred=lambda c: 0.23+0.042*c
units=[(li,s) for li,l in enumerate(B) for s in split(l)]
N,M=len(units),len(segs); INF=1e18
dp=[[INF]*(M+1) for _ in range(N+1)]; bk={}; dp[0][0]=0
for k in range(N):
  for j in range(M):
    if dp[k][j]>=INF: continue
    for L in range(1,5):
      if k+L>N or units[k+L-1][0]!=units[k][0]: break
      txt=' '.join(u[1] for u in units[k:k+L]); c=len(txt)+8*txt.count(',')
      for R_ in range(1,4):
        if j+R_>M: break
        if L>1 and R_>1: break
        d=sum(b-a for a,b in segs[j:j+R_])
        e=d-pred(c)
        cost=dp[k][j]+e*e+(0.2 if L>1 else 0)+(0.2*(R_-1))
        if cost<dp[k+L][j+R_]: dp[k+L][j+R_]=cost; bk[(k+L,j+R_)]=(L,R_,e)
if dp[N][M]>=INF: print(f'batch {K}: NO ALIGNMENT ({M} segs, {N} sentences)'); sys.exit(2)
k,j=N,M; groups=[]
while k>0:
  L,R_,e=bk[(k,j)]; groups.append((k-L,k,j-R_,j,e)); k-=L; j-=R_
groups.reverse()
worst=max(abs(g[4]) for g in groups)
for g in sorted(groups,key=lambda g:-abs(g[4]))[:6]: print('  ',round(g[4],2),[u[1] for u in units[g[0]:g[1]]],g[3]-g[2],'segs', [round(b-a,2) for a,b in segs[g[2]:g[3]]])
print(f'batch {K}: {M} segs / {N} sentences, cost {dp[N][M]:.2f}, worst {worst:.2f}s, merges {sum(1 for g in groups if g[1]-g[0]>1)}, splits {sum(1 for g in groups if g[3]-g[2]>1)}')
S=json.load(open('rstatus.json'))
bad=[g for g in groups if abs(g[4])>max(0.7,0.35*pred(sum(len(u[1]) for u in units[g[0]:g[1]])))]
if bad:
  print('REJECTED: a clip length doesn\'t fit its line'); S['rejected'].append(K); json.dump(S,open('rstatus.json','w')); sys.exit(3)
lines={}
for a,b,j1,j2,e in groups:
  li=units[a][0]; lines.setdefault(li,[]).extend(segs[j1:j2])
out='/Users/vkarthik/Projects/Joey/public/voice/'
vj='/Users/vkarthik/Projects/Joey/src/data/voice.json'; man=json.load(open(vj))
for li,ss in lines.items():
  # index of first/last seg in global list for padding limits
  i1=segs.index(ss[0]); i2=segs.index(ss[-1])
  prev_end=segs[i1-1][1] if i1>0 else 0; nxt=segs[i2+1][0] if i2+1<M else dur
  s0=max(prev_end+(ss[0][0]-prev_end)/2, ss[0][0]-0.12); e0=min(ss[-1][1]+(nxt-ss[-1][1])/2, ss[-1][1]+0.2)
  base=max(0,s0-0.5)
  pieces=[((s0 if q==0 else a-0.08)-base, (e0 if q==len(ss)-1 else b+0.12)-base) for q,(a,b) in enumerate(ss)]
  fc='';lab=''
  for q,(a,b) in enumerate(pieces):
    fc+=f'[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS[p{q}];'; lab+=f'[p{q}]'
    if q<len(pieces)-1: fc+=f'anullsrc=r=24000:cl=mono,atrim=0:0.2[g{q}];'; lab+=f'[g{q}]'
  fc+=f'{lab}concat=n={len(pieces)*2-1}:v=0:a=1,afade=t=in:d=0.03[o]'
  fn='n-'+hashlib.sha1(norm(B[li]).encode()).hexdigest()[:10]+'.mp3'
  subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(base),'-t',str(e0-base+0.5),'-i',src,'-filter_complex',fc,'-map','[o]','-ac','1','-c:a','libmp3lame','-b:a','48k',out+fn],check=True)
  man['files'][B[li]]=fn
json.dump(man,open(vj,'w'),ensure_ascii=False,indent=1)
S['done'].append(K); json.dump(S,open('rstatus.json','w'))
print(f'{len(lines)} clips written; manifest has {len(man["files"])} lines')
