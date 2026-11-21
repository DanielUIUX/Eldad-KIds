# Rulare: afconvert -f WAVE -d LEI16@16000 -c 1 voce.mp3 v.wav && python3 tools/align-voice.py v.wav src/data/stories.ts <slug>
# Potrivește propozițiile unei povești cu pauzele din înregistrare (programare dinamică):
# alege N-1 pauze astfel încât durata fiecărei propoziții să fie cât mai aproape de cea
# așteptată după numărul de litere, preferând pauzele lungi.
import sys,re,json,struct,math
wav,storyfile,slug=sys.argv[1:4]
b=open(wav,"rb").read(); i=12
while True:
    cid=b[i:i+4]; sz=struct.unpack("<I",b[i+4:i+8])[0]
    if cid==b"fmt ": sr=struct.unpack("<I",b[i+12:i+16])[0]
    if cid==b"data": data=b[i+8:i+8+sz]; break
    i+=8+sz+(sz&1)
d=struct.unpack("<%dh"%(len(data)//2),data)
src=open(storyfile).read(); blk=src[src.index('slug: "%s"'%slug):]
ps=re.search(r'paragraphs: \[(.*?)\n    \],',blk,re.S).group(1)
paras=[json.loads(m) for m in re.findall(r'^\s*("(?:[^"\\]|\\.)*"),?$',ps,re.M)]
sents=[(pi,m.strip()) for pi,p in enumerate(paras) for m in (re.findall(r'[^.!?»]+[.!?]+[»”"]?\s*',p) or [p]) if m.strip()]
fr=int(sr*0.02); rms=[math.sqrt(sum(x*x for x in d[k:k+fr])/fr) for k in range(0,len(d)-fr,fr)]
thr=max(rms)*0.035
sil=[];s=None
for k,r in enumerate(rms):
    if r<thr:
        if s is None: s=k
    else:
        if s is not None and (k-s)*0.02>=0.25: sil.append((s*0.02,k*0.02))
        s=None
lead=next(k for k,r in enumerate(rms) if r>=thr)*0.02
tail=(len(rms)-next(k for k,r in enumerate(reversed(rms)) if r>=thr))*0.02
sil=[(a,e) for a,e in sil if a>lead and e<tail]
N=len(sents); chars=[len(t) for _,t in sents]; tot=sum(chars)
exp=[(tail-lead)*c/tot for c in chars]
# boundaries: index 0 = start (lead), then candidate pauses; segment i runs from boundary start to next boundary start
starts=[lead]+[max(a,e-0.15) for a,e in sil]; plen=[0]+[e-a for a,e in sil]; M=len(starts)
INF=1e18
# dp[n][j] = best cost with sentence n starting at boundary j
dp=[[INF]*M for _ in range(N)]; bk=[[-1]*M for _ in range(N)]
dp[0][0]=0
for n in range(1,N):
    for j in range(n,M):
        best=INF;arg=-1
        for k in range(n-1,j):
            if dp[n-1][k]>=INF: continue
            dur=starts[j]-starts[k]; c=dp[n-1][k]+((dur-exp[n-1])/exp[n-1])**2
            if c<best: best=c;arg=k
        if arg>=0:
            dp[n][j]=best-0.35*min(plen[j],1.5); bk[n][j]=arg
best=INF;arg=-1
for j in range(N-1,M):
    if dp[N-1][j]>=INF: continue
    dur=tail-starts[j]; c=dp[N-1][j]+((dur-exp[N-1])/exp[N-1])**2
    if c<best: best=c;arg=j
idx=[arg]
for n in range(N-1,0,-1): idx.append(bk[n][idx[-1]])
idx=idx[::-1]; st=[round(starts[j],2) for j in idx]
print("dur %.1f pauses %d sentences %d paragraphs %d"%(tail,len(sil),N,len(paras)))
for n,(pi,t) in enumerate(sents):
    end=st[n+1] if n+1<N else tail
    print("%2d p%d %6.2f  %4.1f cps  pause %.2f  %s"%(n,pi,st[n],len(t)/(end-st[n]),plen[idx[n]],t[:42]))
print(json.dumps(st)); print("seconds",round(tail))
