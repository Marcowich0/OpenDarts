"""Adds screws, colours, assembly groups, the exploded view and saved views to the model."""
import json,collections,re,math
d=json.load(open('parts.json')); ZS=1.7; st=[]; C=lambda c,**p: st.append({'command':c,'params':p})
v=lambda o:[round(o[0],2),round(o[1],2),round(o[2]*ZS,2)]
P={1:'1 Base',2:'2 Electronics',3:'3 Light ring',4:'4 Wall screws',5:'5 Dartboard',6:'6 Surround',7:'7 Cameras'}
K={'m3i':('M3 insert',2,5.7,0,0),'m2i':('M2 insert',1.6,4,0,0),'m310':('M3 x 10',1.5,10,2.8,3),'m316':('M3 x 16 countersunk',1.5,14.35,2.9,1.65),'m216c':('M2 x 16 countersunk',1,14.9,1.9,1.1),'wood':('Wood screw 4 x 25',1.9,22.7,4,2.3),'wall':('Wall screw',2.4,60,4.6,3)}
grp=collections.OrderedDict(); cnt=collections.Counter(); fast=[]
for h in d['hw']:
    n,r,L,R,HH=K[h['k']]; cnt[n]+=1; b=f'{n} #{cnt[n]:02d}'; a=h['ax']; p=h['p']; base=[round(p[i]-a[i]*L,4) for i in range(3)]
    C('solid.cylinder',radius=r,height=L,base=base,axis=a,operation='new',body_name=b,name=b)
    if R: C('solid.cylinder',radius=R,height=HH,base=p,axis=a,operation='join',targets=[b],name=b+' head')
    fast.append(b); grp.setdefault((h['step'],n,tuple(v(h['off']))),[]).append(b)
for s in [*P.values(),'Wiring','Other arm heights']: C('component.create',name=s,activate=False)
moves=[]
def comp(name,parent,bodies,off):
    C('component.create',name=name,parent=parent,activate=False); C('component.move_bodies',bodies=bodies,component=name)
    if any(off): moves.append({'occurrence':name,'translate':off})
multi={'pi':'Raspberry Pi 5','led':'LED controller An-Penta-Plus','board':'Board'}
nice={'REF power supply':'Power supply','REF 5 V converter':'5 V converter','REF strip converter':'Effect strip converter','REF effect strip':'Effect strip','REF light strip':'Board light strip','REF surround':'Dartboard surround'}
G=collections.OrderedDict()
for p in d['parts']:
    n=p['n']; k=multi.get(p['id']) or nice.get(n) or n.replace('REF camera','Camera').replace('REF cable','Cable')
    G.setdefault(k,[p['step'],[],v(p['off'])])[1].append(n)
for k,(s,b,o) in sorted(G.items(),key=lambda x:(x[1][0],x[0])): comp(k,P[s],b,o)
num=collections.Counter()
for (s,n,o),b in grp.items(): num[n]+=1; comp(f'{n} set {num[n]}',P[s],b,list(o))
W=json.load(open('out/wires.json'))
C('component.move_bodies',bodies=['WIRE '+w['name'] for w in W],component='Wiring'); moves.append({'occurrence':'Wiring','translate':[0,0,round(55*ZS,2)]})
hid=['Camera arm 180','Camera face 180','Camera arm 240','Camera face 240']
C('component.move_bodies',bodies=hid,component='Other arm heights')
C('component.create',name='Camera field of view',parent=P[7],activate=False); C('component.move_bodies',bodies=['REF camera view'],component='Camera field of view')
C('explode.create',name='Exploded view',moves=moves)
allb=[p['n'] for p in d['parts']]+hid+['WIRE '+w['name'] for w in W]+fast; main,st=st,[]
S=math.sqrt(.5);h=210;a=math.radians(37);t=math.atan(.46875);z=75.6;Z=75+h;lo=350-(Z-z)/math.tan(a+t);far=-345;hi=Z-(350-far)*math.tan(a-t)
C('sketch.create',plane={'origin':[0,0,0],'x_dir':[S,S,0],'y_dir':[0,0,1]},name='Camera view height');C('sketch.line',points=[[350,Z],[far,hi],[far,z],[lo,z]],closed=True);C('sketch.finish')
C('solid.extrude',sketch='Camera view height',distance=1500,operation='new',direction='symmetric',body_name='REF camera view',name='REF camera view')
C('sketch.create',plane={'origin':[350*S,350*S,Z],'x_dir':[-math.cos(a)*S,-math.cos(a)*S,-math.sin(a)],'y_dir':[-S,S,0]},name='Camera view width');C('sketch.line',points=[[0,0],[900,-750],[900,750]],closed=True);C('sketch.finish')
C('solid.extrude',sketch='Camera view width',distance=1600,operation='intersect',direction='symmetric',targets=['REF camera view'],name='REF camera view width')
C('solid.cylinder',radius=380,height=400,base=[0,0,0],operation='intersect',targets=['REF camera view'],name='REF camera view trim')
pre,st=st,[]
for rx,c in (('^Ring diffuser','#fff6e6'),('^REF Pi 5 board','#0f7a3d'),('^REF (Pi 5 (ports|cooler)|power)','#b8bcc2'),('^REF An-Penta','#3f6fd0'),('^REF (plugs|USB)','#d04a3a'),('^REF (strip converter|5 V)','#d08a2e'),('^REF dartboard|^REF dark (inner|outer)','#101010'),('^REF light (inner|outer)','#e8d9ae'),('^REF (dark (treble|double)|bull)','#c4202b'),('^REF (light (treble|double)|outer bull)','#0f7a3d'),('^(Corner plate|Camera arm)','#8d97a3'),('^Camera face','#b4bdc7'),('^Centre plate','#78828d'),('^Side plate','#a3abb4'),('^Terminal cover','#c3cad1'),('^Board mount','#e0b04a'),('^Ring segment','#aeb7c1'),('^REF cable tie','#f1f1ec'),('insert #','#e0a52c'),(r'^(M\d.* x |Wall screw|Wood screw)','#c9d0d6'),(r'^REF camera( \(\d\))?$','#30363d'),('^REF surround','#3b4045'),('^REF effect strip','#38c4f0'),('^Effect diffuser','#cfeefa'),('^REF light strip','#fff2c9')):
    b=[n for n in allb if re.search(rx,n) and 'insert' not in n or 'insert' in rx and 'insert' in n]; assert b,rx; C('appearance.assign',bodies=b,color=c,opacity=1,pbr={'metallic':0,'roughness':.9 if rx.startswith('^REF d') else .6,'dielectric_ior':1.5})
for w in W: C('appearance.assign',bodies=['WIRE '+w['name']],color='#e8e8e8' if w['name']=='mains' else w['color'],opacity=1)
C('appearance.assign',bodies=['REF camera view'],color='#5aa7f2',opacity=.22)
C('browser.visibility',visible=False,folder='sketches');C('browser.visibility',visible=False,items=hid+['REF camera view'])
for n,t_,y,p,r_,D in (('Exploded, angle',[30,-10,600],1.8939223961424596,.6225133846329372,1.7636215865767666,2829.805647036559),('Exploded, side',[0,0,620],1.588976141867875,0,math.pi/2,3300.545409474016),('Assembled',[0,0,90],1.9416876156075589,.9703001062789404,1.8812745224326641,1708.9763017666453)): C('view.save',name=n,camera={'target':t_,'yaw':y,'pitch':p,'roll':r_,'distance':D,'fov':.5,'up':'z'})
json.dump(pre+main+st,open('out/finish.json','w')); print(dict(cnt),len(moves),'moves')
