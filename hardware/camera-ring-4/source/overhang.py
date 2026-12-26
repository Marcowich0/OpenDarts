"""usage: overhang.py STL...  Layer-by-layer check of print-oriented STLs.
Every layer is compared with the one below. Material further out than a 45 degree slope is a bridge (support on two
opposite sides) or a cantilever (support on one side); a region touching nothing below is an island."""
import sys,struct,numpy as np,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import nd
from concurrent.futures import ProcessPoolExecutor
PX=4.0;LH=0.2
def load(f):
    d=open(f,'rb').read();n=struct.unpack('<I',d[80:84])[0]
    a=np.frombuffer(d,dtype=np.dtype([('n','<3f4'),('v','<9f4'),('a','<u2')]),offset=84,count=n)['v'].reshape(-1,3,3).astype(float); return a
def layer(T,z,o,sh):
    # crossing segments, filled by even-odd scan conversion
    s=T[:,:,2]>z; k=s.sum(1); m=(k==1)|(k==2); t=T[m]; s=s[m]
    acc=np.zeros(sh,np.int32)
    if not len(t): return acc>0
    odd=np.where(s.sum(1)==1,s.argmax(1),(~s).argmax(1)); i=np.arange(len(t)); a=t[i,odd]; P=[]
    for d in(1,2):
        b=t[i,(odd+d)%3]; f=((z-a[:,2])/(b[:,2]-a[:,2]))[:,None]; P.append((a+(b-a)*f)[:,:2])
    A=(P[0]-o)*PX; B=(P[1]-o)*PX
    y0=np.minimum(A[:,1],B[:,1]); y1=np.maximum(A[:,1],B[:,1])
    r0=np.ceil(y0-.5).astype(int); r1=np.ceil(y1-.5).astype(int); n=np.maximum(r1-r0,0); idx=np.repeat(np.arange(len(n)),n)
    if not len(idx): return acc>0
    row=np.repeat(r0,n)+(np.arange(len(idx))-np.repeat(np.cumsum(n)-n,n))
    x=A[idx,0]+(row+.5-A[idx,1])*(B[idx,0]-A[idx,0])/(B[idx,1]-A[idx,1]); c=np.clip(np.ceil(x-.5).astype(int),0,sh[1]-1)
    np.add.at(acc,(np.clip(row,0,sh[0]-1),c),1); return (np.cumsum(acc,1)&1)>0
def disk(r):
    k=int(np.ceil(r)); y,x=np.ogrid[-k:k+1,-k:k+1]; return x*x+y*y<=r*r+.01
def check(f):
    T=load(f); T[:,:,2]-=T[:,:,2].min(); o=T.reshape(-1,3).min(0)[:2]-3; hi=T.reshape(-1,3).max(0); sh=(int((hi[1]-o[1]+3)*PX),int((hi[0]-o[0]+3)*PX))
    prev=layer(T,LH/2,o,sh); base=prev.sum()/PX**2; out=[]; D=disk(LH*PX*1.0+1.0)
    N=int(np.ceil(hi[2]/LH)); A=[(np.sin(a),np.cos(a)) for a in np.arange(0,np.pi,np.pi/12)]
    for k in range(1,N):
        z=(k+.5)*LH+.013; cur=layer(T,z,o,sh); new=cur&~prev
        if new.sum()>PX*PX*.5:
            un=nd.opening2(cur&~nd.binary_dilation(prev,D))
            sup=prev&cur
            for R in (nd.label(un) if un.any() else []):
                n=sum(b-a for _,a,b in R); ar=n/PX**2
                if ar<1.5: continue
                pts=np.array([(r,x) for r,a,b in R for x in range(a,b)]); cxy=pts.mean(0)
                pick=pts[np.unique(np.linspace(0,len(pts)-1,60).astype(int))]
                worst=0;cant=0;reach=0;near=[]
                for y,x in pick:
                    best=1e9;nr=1e9
                    for sa,ca in A:
                        L=[]
                        for q in(1,-1):
                            t=np.arange(1,int(60*PX)); yy=np.round(y+q*t*sa).astype(int); xx=np.round(x+q*t*ca).astype(int)
                            ok=(yy>=0)&(yy<sh[0])&(xx>=0)&(xx<sh[1]); yy=yy[ok];xx=xx[ok]; h=np.argmax(sup[yy,xx]); hs=sup[yy,xx][h]; cc=~cur[yy,xx]; g=np.argmax(cc) if cc.any() else 10**6
                            d=(h+1)/PX if hs and g>h-3 else 1e9; L.append(d); nr=min(nr,d)
                        best=min(best,sum(L))
                    near.append(nr)
                    if best>=1e9: cant+=1; reach=max(reach,nr)
                    else: worst=max(worst,best)
                if min(near)>1.0 : kind='ISLAND';w=0 if reach>=1e9 else reach
                elif cant>.12*len(pick): kind='cantilever';w=reach
                else: kind='bridge';w=worst
                out.append((kind,round(float(min(w,999)),1),round(ar,1),round(z,1),round(cxy[1]/PX+o[0],1),round(cxy[0]/PX+o[1],1)))
        prev=cur
    return os.path.basename(f),base,hi[2],out
if __name__=='__main__':
    with ProcessPoolExecutor(8) as e:
        for n,b,h,o in e.map(check,sys.argv[1:]):
            bad=[x for x in o if x[0]=='ISLAND' or x[0]=='cantilever' and x[1]>1.2 or x[0]=='bridge' and x[1]>12]
            print(f"{n:38s} first layer {b:7.0f} mm2 height {h:5.1f} | bridges max {max([x[1] for x in o if x[0]=='bridge'],default=0)} | cantilever max {max([x[1] for x in o if x[0]=='cantilever'],default=0)} | islands {sum(x[0]=='ISLAND' for x in o)}")
            bad.sort(key=lambda x:-x[1]*x[2])
            for x in bad[:7]: print('     ',x)
