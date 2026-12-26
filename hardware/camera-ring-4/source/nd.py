import numpy as np
def binary_dilation(a,D):
    k=D.shape[0]//2;o=np.zeros_like(a);H,W=a.shape
    for y,x in np.argwhere(D):
        dy,dx=y-k,x-k
        o[max(0,dy):H+min(0,dy),max(0,dx):W+min(0,dx)]|=a[max(0,-dy):H-max(0,dy),max(0,-dx):W-max(0,dx)]
    return o
def opening2(a):
    e=a.copy();e[:-1]&=a[1:];b=e.copy();b[:,:-1]&=e[:,1:];b[-1]=0;b[:,-1]=0
    d=b.copy();d[1:]|=b[:-1];c=d.copy();c[:,1:]|=d[:,:-1];return c
def label(a):
    """run based 8-connected components"""
    par=[]
    def find(i):
        while par[i]!=i: par[i]=par[par[i]];i=par[i]
        return i
    runs=[];prev=[]
    for r in np.nonzero(a.any(1))[0]:
        d=np.diff(np.concatenate(([0],a[r].view(np.int8),[0])));s=np.nonzero(d==1)[0];e=np.nonzero(d==-1)[0];cur=[]
        for x0,x1 in zip(s,e):
            i=len(par);par.append(i);cur.append((r,x0,x1,i));runs.append(cur[-1])
            for (pr,p0,p1,j) in prev:
                if pr==r-1 and p0<=x1 and p1>=x0: par[find(i)]=find(j)
        prev=cur
    g={}
    for r,x0,x1,i in runs: g.setdefault(find(i),[]).append((r,x0,x1))
    return list(g.values())
