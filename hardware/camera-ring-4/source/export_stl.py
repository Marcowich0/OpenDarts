"""usage: export_stl.py MODEL.sc OUT_DIR   Exports every printed part once, turned the way it is printed."""
import sys,os,json,subprocess,numpy as np
P={'Centre plate':'centre-plate_x1','Side plate':'side-plate_x4','Corner plate':'corner-plate_x4','Board mount':'board-mount_x1','Terminal cover':'terminal-cover_x1','Effect diffuser':'effect-diffuser_x8','Ring segment A':'ring-segment-a_x4','Ring segment B':'ring-segment-b_x4','Ring diffuser':'ring-diffuser_x8','Camera arm 180':'camera-arm-180_x4','Camera arm 210':'camera-arm-210_x4','Camera arm 240':'camera-arm-240_x4','Camera face 210':'camera-cap_x4'}
q=.5**.5
def rot(b):
    if b.startswith(('ring-segment','effect','terminal')): return [[1,0,0],[0,-1,0],[0,0,-1]]
    if b.startswith('camera-arm'): return [[q,q,0],[0,0,-1],[-q,q,0]]
    if b.startswith('camera-cap'): k,e=np.cos(np.radians(37)),np.sin(np.radians(37)); return [[-q,q,0],[-e*q,-e*q,k],[k*q,k*q,e]]
    return np.eye(3)
D=np.dtype([('n','<3f4'),('v','<9f4'),('a','<u2')])
def orient(b,src,dst):
    a=np.frombuffer(open(src,'rb').read()[84:],dtype=D)['v'].reshape(-1,3,3).astype(float)@np.array(rot(b)).T
    vol=np.einsum('ij,ij->i',a[:,0],np.cross(a[:,1],a[:,2])).sum()/6; assert vol>0,(b,vol)
    p=np.unique(a.reshape(-1,3)[:,:2].round(2),axis=0); best=None
    for d in range(0,360,1 if b.startswith(('centre','side','corner')) else 3):
        c,s=np.cos(np.radians(d)),np.sin(np.radians(d)); r=p@np.array([[c,s],[-s,c]]); lo,hi=r.min(0),r.max(0); w=hi-lo
        if w.max()>252: continue
        # free corner: the P1S cannot print in the front left 18 x 28 mm; slide the part inside the plate if that helps
        for fx,fy in((.5,.5),(1,1),(1,.5),(.5,1),(0,1),(1,0)):
            o=lo-(2+(252-w)*np.array([fx,fy])); u=r-o; bad=((u[:,0]<19)&(u[:,1]<29)).any()
            k=(bad,round(w.max()) if not b.startswith('centre') else 0,abs(fx-.5)+abs(fy-.5),d)
            if best is None or k<best[0]: best=(k,c,s,o,w)
    k,c,s,o,w=best; a=np.dstack([a[:,:,0]*c-a[:,:,1]*s-o[0],a[:,:,0]*s+a[:,:,1]*c-o[1],a[:,:,2]-a[:,:,2].min()]); assert not k[0],(b,'blocked corner')
    out=np.zeros(len(a),D); out['v']=a.reshape(-1,9); open(dst,'wb').write(b'OpenDarts, print orientation'.ljust(80,b' ')+np.uint32(len(a)).tobytes()+out.tobytes()); return w.round(1),a[:,:,2].max().round(1),round(vol/1000,1)
if __name__=='__main__':
    src,dst=sys.argv[1:3]; raw=dst+'/raw'; os.makedirs(raw,exist_ok=True)
    json.dump([{"command":"file.export","params":{"path":os.path.abspath(f"{raw}/{f}.stl"),"bodies":[b]}} for b,f in P.items()],open(raw+'/e.json','w'))
    r=subprocess.run(['solidcraft-cli','run',raw+'/e.json','--in',src,'--quiet'],capture_output=True,text=True)
    if r.returncode: sys.exit(r.stderr[-500:]+r.stdout[-500:])
    for f in P.values(): print(f'{f:32s}',*orient(f,f'{raw}/{f}.stl',f'{dst}/{f}.stl'))
