"""usage: slice.py STL_DIR OUT_DIR [supports]   Slices every STL in Bambu Studio for a P1S. With 'supports' the slicer adds support where it wants it, which shows if a part needs any."""
import sys,os,json,re,glob,subprocess,zipfile
from concurrent.futures import ThreadPoolExecutor
B=glob.glob('/var/lib/flatpak/app/com.bambulab.BambuStudio/x86_64/stable/*/files/share/BambuStudio/profiles/BBL')[0]
def flat(k,n):
    d=json.load(open(f'{B}/{k}/{n}.json')); b=flat(k,d['inherits']) if d.get('inherits') else {}
    for i in d.get('include',[]):
        if os.path.exists(f'{B}/{k}/{i}.json'): b.update(flat(k,i))
    b.update(d); b.pop('inherits',None); b['from']='system'; return b
src,dst=os.path.abspath(sys.argv[1]),os.path.abspath(sys.argv[2]); sup=len(sys.argv)>3; os.makedirs(dst,exist_ok=True)
pr=flat('process','0.20mm Standard @BBL X1C'); pr.update({'wall_loops':'2','sparse_infill_density':'12%','sparse_infill_pattern':'gyroid','enable_support':'1' if sup else '0','support_type':'tree(auto)','support_threshold_angle':'30','brim_type':'no_brim','bridge_no_support':'0','type':'process'})
for n,x in(('p',pr),('m',flat('machine','Bambu Lab P1S 0.4 nozzle')),('f',flat('filament','Bambu PLA Matte @BBL P1S 0.4 nozzle'))): json.dump(x,open(f'{dst}/{n}.json','w'))
def one(f):
    b=os.path.basename(f)[:-4]; w=f'{dst}/{b}'; os.makedirs(w,exist_ok=True)
    p=pr
    if b.startswith(('centre','corner')): p=dict(pr,wall_loops='4',sparse_infill_density='15%'); 
    json.dump(p,open(w+'/p.json','w'))
    r=subprocess.run(['flatpak','run',f'--filesystem={dst}',f'--filesystem={src}','com.bambulab.BambuStudio','--load-settings',f'{w}/p.json;{dst}/m.json','--load-filaments',f'{dst}/f.json','--arrange','0','--orient','0','--slice','0','--outputdir',w,'--export-3mf','o.3mf',f],capture_output=True,text=True,timeout=100)
    try:
        gc=zipfile.ZipFile(w+'/o.3mf').read('Metadata/plate_1.gcode').decode(errors='ignore'); g=float(re.search(r'total filament weight \[g\] : ([\d.]+)',gc)[1]); t=re.search(r'total estimated time: ([^\n;]+)',gc)[1].strip()
        feat='';tot=s=0
        for l in gc.splitlines():
            if l.startswith('; FEATURE:'): feat=l
            elif l.startswith(('G1','G2','G3')):
                m=re.search(r' E([\d.]+)',l)
                if m and re.search(' [XY]',l): e=float(m[1]); tot+=e; s+=e*('upport' in feat)
        return b,int(b.rsplit('_x',1)[1]),g,round(g*s/tot,2),t,''
    except Exception as e: return b,1,0,0,'',f'{e} {r.stdout[-200:]} {r.stderr[-200:]}'
with ThreadPoolExecutor(5) as ex: R=list(ex.map(one,sorted(glob.glob(src+'/*.stl'))))
for x in R: print(f'{x[0]:32s} x{x[1]} {x[2]:7.2f} g  support {x[3]:.2f} g  {x[4]} {x[5]}')
print('TOTAL %.0f g, support %.1f g'%(sum(x[1]*x[2] for x in R if not re.search('arm-(180|240)',x[0])),sum(x[1]*x[3] for x in R)))
