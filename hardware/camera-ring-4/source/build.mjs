import fs from 'fs';
// Builds the camera ring. usage: node build.mjs [park|inplace] script.json     All sizes in mm, z = distance from the wall.
const steps=[]; const ns=p=>new Proxy(function(){}, {get:(_,k)=>ns(p?p+'.'+k:k), apply:(_,__,[a])=>{steps.push({command:p,params:a||{}})}});
const sketch=ns('sketch'), solid=ns('solid'), parameters=ns('parameters'), G=13; // G: light ring and camera arms are drawn 13 mm too low and moved out at the end
parameters.add({name:'psu_width',expression:'115 mm'});parameters.add({name:'psu_height',expression:'30 mm'});parameters.add({name:'surround_gap',expression:'6 mm'});
const S=Math.SQRT1_2,T=18.5,g=.015; let n=0; const rad=d=>d*Math.PI/180,C=d=>Math.cos(rad(d)),Sn=d=>Math.sin(rad(d));
const L=(r,t,z)=>[(r-t)*S,(r+t)*S,z], P=(r,a,z,t=0)=>[r*C(a)-t*Sn(a),r*Sn(a)+t*C(a),z];
const radial=a=>({origin:[0,0,0],x_dir:[C(a),Sn(a),0],y_dir:[0,0,1]}), side=radial(45);
const flatA=(z,a=0)=>({origin:[0,0,z],x_dir:[C(a),Sn(a),0],y_dir:[-Sn(a),C(a),0]}), flat=z=>flatA(z,45), outA=(r,z,a)=>({origin:P(r,a,z),x_dir:[-Sn(a),C(a),0],y_dir:[0,0,1]}), out=(r,z)=>outA(r,z,45);
const sk=(plane,draw)=>{const name=`Sk_${++n}`;sketch.create({plane,name});draw();sketch.finish({});return name};
const poly=p=>sketch.line({points:p,closed:true}), open=p=>sketch.line({points:p,closed:false}), spl=p=>sketch.spline.fit_point({points:p});
const rr=(a,b,c,d,radius)=>sketch.rectangle.rounded({p0:[a,b],p1:[c,d],radius}), circ=(x,y,r)=>sketch.circle.center({center:[x,y],radius:r}), rect=(a,b,c,d)=>poly([[a,b],[c,b],[c,d],[a,d]]);
const ex=(body,plane,draw,d,op='join',dir='positive',extra={})=>{const s=sk(plane,draw);const p={sketch:s,distance:d,operation:op,direction:dir,name:`${body}_${op}_${n}`,...extra};op==='new'?p.body_name=body:p.targets=[body];solid.extrude(p)};
const sector=(body,pts,a0,a1,op='new')=>{const s=sk(radial(a1),()=>poly(pts));const p={sketch:s,axis:'Z',angle:`${a1-a0} deg`,operation:op,name:`${body}_rev${n}`};op==='new'?p.body_name=body:p.targets=[body];solid.revolve(p)};
const cham=(body,edges,distance,name)=>solid.chamfer({body,edges,distance,name});
const cyl=(body,base,axis,radius,height,name,op='cut')=>solid.cylinder({radius,height,base,axis,operation:op,targets:[body],name});
const bez=(A,ta,B,tb,ka,kb,m=12)=>{const l=Math.hypot(B[0]-A[0],B[1]-A[1]),na=Math.hypot(...ta),nb=Math.hypot(...tb);const p1=[0,1].map(k=>A[k]+ka*l*ta[k]/na),p2=[0,1].map(k=>B[k]-kb*l*tb[k]/nb),o=[];for(let i=0;i<=m;i++){const t=i/m,u=1-t;o.push([0,1].map(k=>u*u*u*A[k]+3*u*u*t*p1[k]+3*u*t*t*p2[k]+t*t*t*B[k]))}return o};
const at=(c,z)=>{for(let i=1;i<c.length;i++)if(c[i][1]>=z){const f=(z-c[i-1][1])/(c[i][1]-c[i-1][1]);return c[i-1][0]+f*(c[i][0]-c[i-1][0])}return c.at(-1)[0]};
const box=(r0,z0,r1,z1)=>[[r0,z0],[r1,z0],[r1,z1],[r0,z1]], arcp=(r,a0,a1,m)=>Array.from({length:m+1},(_,i)=>P(r,a0+(a1-a0)*i/m,0).slice(0,2));
// ---- grid: 20 mm pitch, with room for a cable tie under the middle of every bar. planes: [a,b,c] keeps a*u+b*v <= c
const clip=(p,a,b,c)=>{const o=[];for(let i=0;i<p.length;i++){const u=p[i],v=p[(i+1)%p.length],du=a*u[0]+b*u[1]-c,dv=a*v[0]+b*v[1]-c;if(du<=0)o.push(u);if(du*dv<0){const f=du/(du-dv);o.push([u[0]+f*(v[0]-u[0]),u[1]+f*(v[1]-u[1])])}}return o};
const area=p=>Math.abs(p.reduce((s,u,i)=>{const v=p[(i+1)%p.length];return s+u[0]*v[1]-v[0]*u[1]},0))/2;
function pattern(b,deg,planes,u0,u1,rmin=0){
  const F=z=>flatA(z,deg),cells=[];
  for(let i=u0;i<u1;i++)for(let j=-15;j<15;j++){const x=20*i+10,y=20*j+10,h=8.2,k=2.8;
    let p=[[x-h+k,y-h],[x+h-k,y-h],[x+h,y-h+k],[x+h,y+h-k],[x+h-k,y+h],[x-h+k,y+h],[x-h,y+h-k],[x-h,y-h+k]];
    for(const[a,q,c]of planes){p=clip(p,a,q,c-4);if(p.length<3)break}
    const am=Math.atan2(y,x);if(p.length>2&&rmin)p=clip(p,-Math.cos(am),-Math.sin(am),-rmin-3);
    p=p.filter((u,i)=>Math.hypot(u[0]-p[(i+1)%p.length][0],u[1]-p[(i+1)%p.length][1])>.05);
    if(p.length>2&&area(p)>30)cells.push(p)}
  ex(b,F(-1),()=>cells.forEach(p=>poly(p)),6,'cut');
  const ok=(u,v)=>[[-3,-3],[3,-3],[3,3],[-3,3]].every(([a,q])=>Math.hypot(u+a,v+q)>=rmin+1&&planes.every(([pa,pq,c])=>pa*(u+a)+pq*(v+q)<=c-2));
  for(const dir of[0,1]){const o=[];for(let k=-16;k<17;k++){const w=20*k+10;let run=null;for(let v=-320;v<=320;v++){const g=dir?ok(v,w):ok(w,v);if(g)run=run?[run[0],v]:[v,v];if((!g||v===320)&&run){if(run[1]-run[0]>14)o.push([w,...run]);run=null}}}
    if(o.length)ex(b,F(-1),()=>o.forEach(([w,a,e])=>dir?rect(a,w-3,e,w+3):rect(w-3,a,w+3,e)),2.5,'cut')}
}
const rim=[-24,-18,-12,-6,0,6,12,18,24];
// ---- base: one centre plate, four side plates, four corner plates with the legs. The seams are at x, y = +-124
const HS=124, trough=[[317,0],[330.6,0],[330.6,13.4],[339.5,22.3],[339.5,26],[338.7,26],[338.7,24.5],[337.1,24.5],[337.1,22.2],[330.6,15.7],[330.6,34.6],[329,34.6],[329,2.4],[317,2.4]];
const posts=(b,a)=>{const p=P(322.5,a,0);ex(b,flatA(0),()=>circ(p[0],p[1],4.5),'31 mm + surround_gap')}, slots=(b,A)=>{for(const a of A)sector(b,box(327,3,332,7.8),a-.7,a+.7,'cut')};
const seam=k=>({origin:[0,0,0],x_dir:[C(k),Sn(k),0],y_dir:[0,0,1]});
{const b='Centre plate', e=147*Math.SQRT2-HS, E=HS-.1;
  ex(b,'XY',()=>poly([[E,-e],[E,e],[e,E],[-e,E],[-E,e],[-E,-e],[-e,-E],[e,-E]]),3,'new');
  for(const k of[0,90,180,270]){pattern(b,k,[[1,0,HS-4],[-S,S,-19.2],[-S,-S,-19.2]],1,6,44.5);
    ex(b,seam(k),()=>poly(box(HS-6,0,E,12)),2*e,'join','symmetric');ex(b,seam(k),()=>poly([[HS+.79,2.7],[HS-2.51,6],[HS+.79,9.3]]),2*e+9,'cut','symmetric')}
  for(const a of[45,135,225,315]){ // rail for the corner plate: closed all the way round, with 45 degree roof and feet
    ex(b,outA(92,0,a),()=>poly([[-20.5,0],[20.5,0],[20.5,24],[7.6,36.9],[-7.6,36.9],[-20.5,24]]),55);
    ex(b,outA(30,0,a),()=>poly([[-14,0],[14,0],[14,30.5],[7.6,36.9],[-7.6,36.9],[-14,30.5]]),64);
    ex(b,outA(96.9,0,a),()=>poly([[-11.06,-1],[11.06,-1],[11.06,-.1],[15.15,3.94],[15.15,19.06],[5.06,29.15],[-5.06,29.15],[-15.15,19.06],[-15.15,3.94],[-11.06,-.1]]),60,'cut');
    solid.hole({position:P(122,a,36.9),diameter:3.4,type:'countersink',cs_diameter:6.4,cs_angle:'90 deg',direction:[0,0,-1],depth:9,body:b,name:`Lock screw ${a}`});
    ex(b,flatA(-1,a),()=>circ(80,0,2.7),40,'cut');ex(b,flatA(18,a),()=>circ(80,0,5.8),30,'cut')}
  cyl(b,[0,0,0],[0,0,1],44.5,36.5,'Tower','join');
  {const s=sk(radial(0),()=>poly([[0,24.6],[34.35,24.6],[34.35,28.2],[26.3,36.25],[26.3,38],[0,38]]));solid.revolve({sketch:s,axis:'Z',angle:'360 deg',operation:'cut',targets:[b],name:'Cradle seat'})}
  ex(b,{origin:[0,0,0],x_dir:[-1,0,0],y_dir:[0,0,1]},()=>poly([[-34.35,24.6],[34.35,24.6],[34.35,28.2],[26.3,36.25],[26.3,38],[-26.3,38],[-26.3,36.25],[-34.35,28.2]]),13,'cut');
  ex(b,flatA(24.6),()=>poly([[-48,12],[48,12],[48,36],[36,48],[36,75],[-36,75],[-36,48],[-48,36]]),14,'cut');
}
{const b='Side plate', I=HS+.1, E=HS-.1, c=20.7*Math.SQRT2, xo=Math.sqrt(318**2-E*E), ao=Math.asin(E/318)*180/Math.PI;
  ex(b,'XY',()=>poly([[I,-(I-c)],[E+c,-E],[xo,-E],...arcp(318,-ao,ao,24).slice(1,-1),[xo,E],[E+c,E],[I,I-c]]),3,'new');
  pattern(b,0,[[-1,0,-HS-4],[0,1,HS-4],[0,-1,HS-4],[-S,S,-22.7],[-S,-S,-22.7],...rim.map(a=>[C(a),Sn(a),313])],6,16);
  ex(b,'XY',()=>poly([[I,-(I-c)],[HS+6,-(HS+6-c)],[HS+6,HS+6-c],[I,I-c]]),12);
  ex(b,seam(0),()=>poly([[HS+1,2.7],[HS-2.3,6],[HS+1,9.3]]),160,'join','symmetric');
  sector(b,trough,-25,25,'join');for(const q of[1,-1])solid.box({length:140,width:40,height:60,center:[290,q*(E+20),10],operation:'cut',targets:[b],name:`Seam ${q}`});
  for(const q of[1,-1]){
    ex(b,'XY',()=>poly([[HS-6+c,q*(HS-6)],[E+c,q*E],[xo+4,q*E],[xo+4,q*(HS-6)]]),12);
    ex(b,{origin:[150,0,0],x_dir:[0,1,0],y_dir:[0,0,1]},()=>poly([[q*(HS+.79),2.7],[q*(HS-2.51),6],[q*(HS+.79),9.3]]),140,'cut');
    ex(b,'XY',()=>poly([[272.5,q*(HS-11)],[291,q*(HS-11)],[291,q*(HS-5)],[272.5,q*(HS-5)]]),12);ex(b,flatA(-1),()=>poly([[275.85,q*(HS+1)],[275.85,q*(HS-4.2)],[284.15,q*(HS-4.2)],[290.6,q*(HS+1)]]),20,'cut');
    posts(b,q*11)}
  slots(b,[3.2,5,6.8,8.6,13.5,15.5,17.5].flatMap(a=>[a,-a]));
  ex(b,outA(345,0,0),()=>poly([[-9,-1],[9,-1],[9,6],[4,11],[-4,11],[-9,6]]),32,'cut','negative');
  solid.box({length:7,width:8,height:21,center:[331,0,15],operation:'cut',targets:[b],name:'Effect wire hole'});
}
const RO=384, Rb=RO-.27*21, LO=bez([369,20],[0,1],[Rb,146],[.27,1],.5,.45), LI=bez([342,71],[0,1],[348.4,146],[.1,1],.4,.3,8);
const chan=z=>{const k=Math.max(0,Math.min(1,(z-60)/80));return 357+4.8*k*k*(3-2*k)}; // middle of the cable channel in the leg
const K={R:358,Lt:18.4,zf:151.6,Zb:133}, keyShape=(d,o,u0,u1)=>{const w=u=>2.9+.04*u+o;return[[K.R-w(u0),d*u0],[K.R+w(u0),d*u0],[K.R+w(u1),d*u1],[K.R-w(u1),d*u1]]};
const AX=[-C(25)*S,-C(25)*S,-Sn(25)], AP=(s,z0)=>[(376-s*C(25))*S,(376-s*C(25))*S,z0-s*Sn(25)]; // arm screw: pulls the arm inwards and down
{const b='Corner plate';
  ex(b,side,()=>{open([LI[0],[342,0],[369,0],LO[0]]);spl(LO);open([LO[12],LI[8]]);spl(LI)},2*T,'new','symmetric');
  for(const t of[-T,T])cham(b,[L(342,t,50),L(LI[4][0],t,LI[4][1]),L(369,t,10),L(LO[6][0],t,LO[6][1])],2.5,`Leg edges ${t}`);
  const x0=147.2,w=20.2,yo=HS+.1,r1=yo*Math.SQRT2+w,xo=Math.sqrt(318**2-yo*yo),a0=Math.asin(yo/318)*180/Math.PI,p2=(r,t)=>L(r,t,0).slice(0,2);
  ex(b,'XY',()=>poly([p2(x0,-w),p2(r1,-w),[xo,yo],...arcp(318,a0,90-a0,24).slice(1,-1),[yo,xo],p2(r1,w),p2(x0,w)]),3);
  pattern(b,0,[[0,-1,-HS-4],[-S,S,-w-2],...[0,...rim.map(a=>a+24)].map(a=>[C(a),Sn(a),313])],6,16);
  pattern(b,90,[[0,1,-HS-4],[-S,-S,-w-2],...[0,...rim.map(a=>-a-24)].map(a=>[C(a),Sn(a),313])],6,16);
  for(const t of[-1,1])ex(b,flat(0),()=>rect(x0,t*15.2,326.5,t*w),33);
  ex(b,flat(0),()=>rect(x0,-w,156,w),33);
  ex(b,out(99,0),()=>poly([[-11,0],[11,0],[15,4],[15,19],[5,29],[-5,29],[-15,19],[-15,4]]),50);
  for(const q of[1,-1])ex(b,flat(-1),()=>poly([[90,q*4],[99,q*4],[111,q*16],[90,q*16]]),40,'cut'); // lead-in, and it makes the part fit the bed
  sector(b,trough,17,73,'join');solid.box({length:200,width:60,height:60,center:[290,yo-30,20],operation:'cut',targets:[b],name:'Seam 1'});solid.box({length:60,width:200,height:60,center:[yo-30,290,20],operation:'cut',targets:[b],name:'Seam 2'});
  ex(b,flat(0),()=>rect(298,-22,345,22),23.5);ex(b,flat(0),()=>rect(334.8,-T,343,T),34);
  for(const s of[0,1]){const q=p=>s?[p[1],p[0]]:p, pl=s?{origin:[0,196,0],x_dir:[1,0,0],y_dir:[0,0,1]}:{origin:[196,0,0],x_dir:[0,1,0],y_dir:[0,0,1]};
    ex(b,'XY',()=>{poly([[198,yo],[xo+4,yo],[xo+4,HS+6],[204,HS+6]].map(q))},12);ex(b,'XY',()=>poly([[276,HS-4],[284,HS-4],[284,HS+3],[276,HS+3]].map(q)),12);
    ex(b,pl,()=>poly([[HS+1,2.7],[HS-2.3,6],[HS+1,9.3]]),82,'join',s?'negative':'positive');
  }
  for(const a of[33,57])posts(b,a);
  slots(b,[8,15,17,19,21].flatMap(a=>[45+a,45-a]));
  // cables: up through the leg, out of the open slot at the back, and through the holes in the ribs
  const zs=[-1,20,40,60,70,80,90,100,110,120,130,140,146.1];
  ex(b,side,()=>poly([...zs.map(z=>[chan(z)-4.5,z]),...zs.slice().reverse().map(z=>[chan(z)+4.5,z])]),13,'cut','symmetric');
    ex(b,out(283,0),()=>poly([[-6.5,-1],[6.5,-1],[6.5,8],[0,14.5],[-6.5,8]]),78,'cut');
  ex(b,side,()=>poly([[340,7],[353,7],[353,28]]),13,'cut','symmetric');
  ex(b,side,()=>{for(const r of[175.5,286])poly([[r-10,3],[r+10,3],[r+10,6],[r+3,13],[r-3,13],[r-10,6]])},50,'cut','symmetric');
  // pin: goes up through the light ring and into the camera arm. The cable slot is open towards the board
  ex(b,side,()=>poly([[356.7,145.5],[376,145.5],[376,184.5],[374.5,186],[362.5,186],[361.35,184.8],[358.75,166.05],[356.7,164]]),30.8,'join','symmetric');
  ex(b,flat(145.4),()=>rect(355,-6.5,366.3,6.5),50,'cut');ex(b,side,()=>poly([[366,177],[370.4,184],[370.4,187],[366,187]]),13,'cut','symmetric');
  cyl(b,AP(-5,178),AX,3.1,6.5,'Arm insert seat');cyl(b,AP(-1,178),AX,2,9,'Arm insert');
  cyl(b,L(122,0,19.5),[0,0,1],2,12,'Lock insert');
}
sector('Effect diffuser',[[338.5,24.6],[338.5,34.95],[337.5,35.95],[327.6,35.95],[327.6,31.5],[328.9,31.5],[328.95,34.75],[337.3,34.75],[337.3,24.6]],48.45,90-g);
{const b='Board mount';const s=sk(radial(0),()=>poly([[0,24.9],[34,24.9],[34,28.1],[26,36.1],[26,37],[0,37]]));solid.revolve({sketch:s,axis:'Z',angle:'360 deg',operation:'new',body_name:b,name:b});
  for(const a of[90,210,330]){const p=P(16.5,a,0);ex(b,flatA(24),()=>circ(p[0],p[1],4.7),4.5,'cut');solid.hole({position:[p[0],p[1],28.5],diameter:4.4,type:'countersink',cs_diameter:9.4,cs_angle:'90 deg',direction:[0,0,1],depth:10,body:b,name:`Board screw ${a}`})}
  ex(b,flatA(24),()=>circ(0,0,2.2),14,'cut')}
// ---- light ring. A = plain, with a tongue at both ends. B = goes around a leg, with a pocket at both ends
const Zb=K.Zb, ZW=145.75;
const ring=[[343,154],[361,154],[363,152],[363,Zb+.6],[362.4,Zb],[351,Zb],[349.5,Zb+1.5],[349.5,Zb+4],[353,Zb+7.5],[353,151],[345.4,151],[345.4,152.4],[343.8,152.4],[343.8,151],[342,151],[342,153]];
for(const[b,a]of[['Ring segment A',0],['Ring segment B',45]]){
  sector(b,ring,a-22.5+g,a+22.5-g);
  // u = distance from the seam into segment B
  const J=(e,d)=>({plan:z=>flatA(z,e),face:r=>outA(r,0,e),pt:(r,u,z)=>P(r,e,z,d*u),F:p=>p.map(([u,z])=>[d*u,z])});
  if(a){
    ex(b,side,()=>poly([[356.5,Zb],[Rb,Zb],[RO,154],[352,154],[352,151.5],[356.5,151.5]]),2*T,'join','symmetric');
    for(const t of[-T,T])cham(b,[L((Rb+RO)/2,t,(Zb+154)/2)],2.5,`Shoulder edge ${t}`);
    const q=(t,r=362.9)=>[Math.sqrt(r*r-t*t),t],fl=bez([372.5,T],[-1,0],q(60),[-60,q(60)[0]],.27,.62,10);
    for(const s of[1,-1])for(const[z,h,inner]of[[Zb,152-Zb,[q(68,359),q(40,359),[355.2,12]]],[152,2,[q(68,357),q(40,357),[353.6,12]]]]){const m=p=>[p[0],s*p[1]];
      ex(b,flat(z),()=>{spl(fl.map(m));open([fl[10],q(64),q(68),...inner,[372,12],fl[0]].map(m))},h,'join','positive',h===2?{taper:'-45 deg'}:{})}
    ex(b,flat(Zb-1),()=>rect(356.5,-15.6,376.2,15.6),30,'cut');
    ex(b,out(346,ZW),()=>circ(0,0,3),14,'cut');
    for(const[e,d]of[[22.5,1],[67.5,-1]]){const j=J(e,d);
      ex(b,j.plan(Zb-1),()=>poly(keyShape(d,.1,-1,K.Lt+.3)),K.zf+.15-Zb+1,'cut');ex(b,j.face(353.7),()=>poly(j.F([[.15,K.zf+.3],[K.Lt+.6,K.zf+.3],[K.Lt+.6,K.zf-K.Lt-.45]])),8.6);
      cyl(b,j.pt(K.R,10,138),[0,0,1],2,12.4,'Joint insert')}
  }else for(const[e,d]of[[22.5,1],[-22.5,-1]]){const j=J(e,d);
    ex(b,j.plan(Zb),()=>poly(keyShape(d,0,-1.5,K.Lt)),K.zf-Zb);ex(b,j.face(350),()=>poly(j.F([[0,K.zf],[0,K.zf+.5],[K.Lt+1,K.zf+.5],[K.Lt+1,K.zf-K.Lt-1]])),14,'cut');
    solid.hole({position:j.pt(K.R,10,Zb),diameter:3.4,type:'countersink',cs_diameter:5.9,cs_angle:'90 deg',direction:[0,0,1],depth:20,body:b,name:'Joint screw'})}
}
sector('Ring diffuser',[[343.95,150.6],[348.1,Zb+1.6],[349.35,Zb+1.6],[349.35,Zb+4.3],[349.95,Zb+4.9],[348.9,Zb+6.2],[345.55,150.6],[345.2,150.9],[345.2,152.2],[344,152.2]],g,45-g);
// ---- camera arms, 180, 210 and 240 mm above the board
const Z0=154.02, wall0=(H,W)=>bez([365.4,172],[.15,1],H(1,-18.5),W,.36,.36);
for(const [h,tilt,ka,kb] of[[210,37,.42,.36],[180,34,.42,.38],[240,40,.42,.34]]){
  const c=C(tilt),s=Sn(tilt),N=[-c,-s],W=[-s,c],zL=62+h,p0=[350+17*c,zL+17*s],H=(d,w)=>[p0[0]+d*N[0]+w*W[0],p0[1]+d*N[1]+w*W[1]],M=12;
  const Ko=bez([RO,Z0],[.27,1],H(-10,-18.5),W,ka,kb),F0=bez([355,Z0],[.08,1],H(12,-18.5),W,ka*.9,kb*.9),wa=wall0(H,W);
  
  const off=q=>wa.map((p,i)=>{const a=wa[Math.max(0,i-1)],b=wa[Math.min(M,i+1)],m=Math.hypot(b[0]-a[0],b[1]-a[1]);return[p[0]+q*4*(b[1]-a[1])/m,p[1]-q*4*(b[0]-a[0])/m]}),F4=off(-1),K4=off(1);
  const profile=()=>{open([F0[0],Ko[0]]);spl(Ko);open([Ko[M],H(-10,16.2),H(-7.7,18.5),H(10,18.5),H(12,16.5),F0[M]]);spl(F0)},P3=(q,t)=>L(q[0],t,q[1]);
  const cam=d=>({origin:P3(H(d,0),0),x_dir:[-S,S,0],y_dir:[-s*S,-s*S,c]}), acr=w=>({origin:P3(H(0,w),0),x_dir:[-S,S,0],y_dir:[-c*S,-c*S,-s]});
  for(const [b,front] of[[`Camera arm ${h}`,0],[`Camera face ${h}`,1]]){
    ex(b,side,profile,2*T,'new','symmetric');
    for(const t of[-T,T])cham(b,[P3(Ko[6],t),P3(F0[7],t),P3(H(-10,0),t),P3(H(12,0),t),P3(H(-8.85,17.35),t),P3(H(3,18.5),t),P3(H(11,17.5),t)],2.5,`${b} edges ${t}`);
    if(front){
      ex(b,side,()=>poly([H(8.1,40),H(8.1,16.15),H(-7.85,16.15),H(-7.85,-16.15),H(8.1,-16.15),H(8.1,-18.45),H(150,-18.45),H(150,-200),H(-90,-200),H(-90,40)]),60,'cut','symmetric');
      ex(b,side,()=>poly([H(8.1,17),H(-9,17),H(-9,-17),H(8.1,-17)]),32.6,'cut','symmetric');
      ex(b,cam(2),()=>rr(-14.9,-14.9,14.9,14.9,2),8,'cut','negative');
      ex(b,cam(.3),()=>{rr(-16.4,-16.1,16.4,16.1,.5);rr(-14.9,-14.9,14.9,14.9,1.5)},8.5,'join','negative');
      ex(b,cam(0),()=>{for(const x of[-13.55,13.55])for(const y of[-13.55,13.55])rr(x-2.45,y-2.45,x+2.45,y+2.45,1)},10.4,'join','negative');
      ex(b,cam(-1),()=>{circ(14,-14,1.6);circ(-14,14,1.6)},5.3,'cut','negative');ex(b,cam(-1),()=>{circ(14,-14,1.1);circ(-14,14,1.1)},8.6,'cut','negative');
      ex(b,acr(11.2),()=>rect(-20,-10,-16,-1.45),8,'cut');
      ex(b,cam(9),()=>circ(0,0,8.2),5,'cut','negative');
      cham(b,[L(H(12,0)[0]+8.2*W[0],0,H(12,0)[1]+8.2*W[1])],1.4,`${b} lens cone`);
    }else{
      ex(b,side,()=>poly([H(8,40),H(30,40),H(30,-18.5),H(8,-18.5)]),60,'cut','symmetric');
      ex(b,side,()=>poly([H(-8,-16.3),H(10,-16.3),H(10,16.3),H(-8,16.3)]),60,'cut','symmetric');
      // two seats press the corners of the camera board against the cap
      ex(b,acr(-16.4),()=>poly([[16.2,-8.1],[16.2,-1.6],[11.4,-1.6],[4.9,-8.1]]),5);ex(b,acr(11.4),()=>rect(-18.5,-8.1,-11.4,-1.6),5);
      for(const q of[1,-1])solid.hole({position:P3(H(-10,-14*q),14*q),diameter:2.3,type:'countersink',cs_diameter:4.1,cs_angle:'90 deg',direction:[-c*S,-c*S,-s],depth:10,body:b,name:`${b} cap screw ${q}`});
      ex(b,side,()=>{open([F4[0],K4[0]]);spl(K4);open([K4[M],H(-3,-14),H(5,-14),F4[M]]);spl(F4)},14,'cut','symmetric');
      ex(b,side,()=>poly([H(-7.4,-14),H(2,-14),H(2,-31),H(-2,-31),H(-7.4,-20.5)]),14,'cut','symmetric');
      ex(b,side,()=>poly([[360.65,153],[376.15,153],[376.15,173.2],[361.2,173.2],[358.55,153.9]]),31.1,'cut','symmetric');
      cyl(b,AP(-20,165),AX,1.7,24,`${b} screw`);cyl(b,AP(-23.2,165),AX,3.2,20,`${b} screw head`);
    }}
  if(h===210){const r='REF camera';ex(r,cam(-1.6),()=>rr(-16,-16,16,16,1),1.6,'new','negative');ex(r,cam(-.1),()=>circ(0,0,7),17.1,'join','negative');ex(r,cam(-2),()=>{circ(14,-14,1.1);circ(-14,14,1.1)},3,'cut','negative')}
}
if(process.argv[2]!=='inplace'){for(const[h,x,y] of[[180,260,-160],[240,330,-230]])solid.move({bodies:[`Camera arm ${h}`,`Camera face ${h}`],translate:[`${x} mm`,`${y} mm`,'0 mm'],name:`Park arm ${h}`})}
// ---- assembly
solid.move({bodies:['Ring segment A','Ring segment B','Ring diffuser','Camera arm 180','Camera arm 210','Camera arm 240','Camera face 180','Camera face 210','Camera face 240','REF camera'],translate:['0 mm','0 mm',`${G} mm`],name:'Light ring and cameras to their height'});
n=1000;const sect=(body,pts,a0,a1)=>{const name=sk(radial(a1),()=>poly(pts));solid.revolve({sketch:name,axis:'Z',angle:`${a1-a0} deg`,operation:'new',body_name:body,name:`${body}_rev`})};
const up=p=>p.map(([r,z])=>[r,z+G]),pat=(bodies,count,name,o={})=>solid.pattern.circular({bodies,axis:'Z',count,name,...o});
solid.mirror({bodies:['Effect diffuser'],plane:'XZ',name:'Effect diffuser pair'});
pat(['Side plate','Corner plate','Ring segment A','Ring segment B','Camera arm 210','Camera face 210','REF camera'],4,'Structure x4'); pat(['Effect diffuser','Effect diffuser (2)'],4,'Effect diffusers x8'); pat(['Ring diffuser'],8,'Ring diffusers x8');
sect('REF light strip',up(box(351.2,140.75,352.95,150.75)),0,360);sect('REF effect strip',up(box(330.65,11.55,332.4,21.55)),-88,268);sect('REF dartboard',up(box(0,24.05,225.5,62)),0,360);
sect('REF surround',up([[226,24.05],[340,24.05],[340,45],[338.5,50],[334.5,54.5],[329,57],[226,57]]),0,360);
const rb=(name,l,w,h,c)=>solid.box({length:l,width:w,height:h,center:c,operation:'new',body_name:name,name});
rb('REF Pi 5 board',85,56,1.5,[-10,168.5,6.25]);rb('REF Pi 5 ports',24,54,16.4,[-43,168.5,15.2]);rb('REF Pi 5 cooler',58,42,14,[2,168.5,14]);rb('REF An-Penta-Plus case',108,120,29,[-200,0,17.55]);solid.box({length:132,width:120,height:2.5,center:[-200,0,4.3],operation:'join',targets:['REF An-Penta-Plus case'],name:'An-Penta-Plus flanges'});rb('REF plugs top',92,30,14,[-200,75.05,17]);rb('REF plugs bottom',92,30,14,[-200,-75.05,17]);rb('REF strip converter',64,57,22,[200,55,14.05]);rb('REF 5 V converter',64,57,22,[200,-55,14.05]);
const bx=(body,op,x0,x1,y0,y1,z0,z1,nm)=>solid.box({length:Math.abs(x1-x0),width:Math.abs(y1-y0),height:z1-z0,center:[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],operation:op,name:nm,...(op==='new'?{body_name:body}:{targets:[body]})});
const cy=(body,op,x,y,rad,z0,z1,nm)=>solid.cylinder({radius:rad,height:z1-z0,base:[x,y,z0],operation:op,name:nm,targets:[body]});
const tie=(nm,B)=>B.forEach((v,i)=>bx(nm,i?'join':'new',...v,`${nm} ${i}`));
[[190,55,1],[210,55,2],[190,-55,3],[210,-55,4]].forEach(([u,v,i])=>{const l=(z0,z1,a,b)=>[u-1.8,u+1.8,v+a,v+b,z0,z1];tie(`REF cable tie ${i}`,[l(.1,1.3,-30.3,30.3),l(.1,26.3,-30.3,-29.1),l(.1,26.3,29.1,30.3),l(25.1,26.3,-30.3,30.3)])});
[[50,7],[-50,8]].forEach(([y,i])=>{const x0=-267.8,x1=-132.2;tie(`REF cable tie ${i}`,[[x0,x1,y-2.3,y+2.3,.1,1.3],[x0,x0+1.2,y-2.3,y+2.3,.1,33.5],[x1-1.2,x1,y-2.3,y+2.3,.1,33.5],[x0,x1,y-2.3,y+2.3,32.2,33.5]])});
[[-29,193,1,11],[29,144,-1,12]].forEach(([x,y,m,i])=>{const X=(a,b)=>[x-1.2,x+1.2,Math.min(y+m*a,y+m*b),Math.max(y+m*a,y+m*b)],E=m>0?10.3:7.4;tie(`REF cable tie ${i}`,[[...X(-.5,.5),.2,8.2],[...X(E-1,E),.2,8.2],[...X(-.5,E),.2,1.2],[...X(-.5,E),7.1,8.2]]);if(i===11)for(const yy of[144,193])for(const xx of[-29,29])cy('REF Pi 5 board','cut',xx,yy,1.35,4,9,`Pi hole ${xx} ${yy}`)});
// ---- power supply: any size up to 215 x 115 x 32 mm, two cable ties. The cover fits the psu_width and psu_height parameters
const YC=-210,mm=x=>`${x} mm`,W2='psu_width / 2';
solid.box({length:215,width:'psu_width',height:'psu_height',corner:[mm(-99),`${YC} mm - ${W2}`,mm(3.05)],operation:'new',body_name:'REF power supply',name:'REF power supply'});
{const b='Terminal cover',B=(op,x0,x1,y0,y1,z0,z1,q)=>solid.box({length:x1-x0,width:`(${y1}) - (${y0})`,height:`(${z1}) - (${z0})`,corner:[mm(x0),y0,z0],operation:op,name:`${b} ${q}`,...(op==='new'?{body_name:b}:{targets:[b]})}),
  o=`${YC} mm - ${W2}`,O=`${YC} mm + ${W2}`,top='3.4 mm + psu_height';
  B('new',-117.5,-73.5,`${o} - 2.1 mm`,`${O} + 2.1 mm`,'3.1 mm',`${top} + 1.6 mm`,1);B('cut',-115.9,-71.5,`${o} - 0.5 mm`,`${O} + 0.5 mm`,'2 mm',top,2);
  // cables leave through the two sides, in front of the end of the supply
  B('cut',-115.5,-100,`${o} - 4 mm`,`${o} + 0.5 mm`,'2 mm','13 mm',3);B('cut',-115.5,-100,`${O} - 0.5 mm`,`${O} + 4 mm`,'2 mm','13 mm',4)}
[[70,5,34.5],[-90,6,36.3]].forEach(([u,i,h])=>{const a=`${YC} mm - ${W2} - 3.6 mm`,z=(y0,y1,z0,z1,q)=>solid.box({length:4.6,width:y1,height:z1,corner:[mm(u-2.3),y0,mm(z0)],operation:q?'join':'new',name:`REF cable tie ${i} ${q}`,...(q?{targets:[`REF cable tie ${i}`]}:{body_name:`REF cable tie ${i}`})}),H=`psu_height + ${h-30} mm`;
  z(a,'psu_width + 7.2 mm',.1,1.2,0);z(a,'1.2 mm',.1,H,1);z(`${YC} mm + ${W2} + 2.4 mm`,'1.2 mm',.1,H,2);solid.box({length:4.6,width:'psu_width + 7.2 mm',height:1.2,corner:[mm(u-2.3),a,`${H} - 1.1 mm`],operation:'join',targets:[`REF cable tie ${i}`],name:`REF cable tie ${i} 3`})});
sect('REF outer bull',up(box(6.35,62,16,62.4)),0,360);sect('REF bull',up(box(0,62,6.35,62.4)),0,360);
// ---- wiring
{const rot=(r,t,z,a)=>P(r,a,z,t);
const legIn=(t,a,side,ts=t)=>[140,125,110,95,80,65,50,35].map(z=>rot(chan(z),t,z,a)).concat([rot(356,t,20,a),rot(350,ts,9,a),rot(340,ts,4.6,a),rot(318,ts,3.2,a),rot(300,ts,3.6,a),rot(291,ts+side*2,5.4,a),rot(288,side*9,6.6,a),rot(287,side*24,7,a)]);
const camIn=(h,tilt,kb,a,t)=>{const c=C(tilt),s=Sn(tilt),N=[-c,-s],W=[-s,c],zL=62+h,p0=[350+17*c,zL+17*s],H=(d,w)=>[p0[0]+d*N[0]+w*W[0],p0[1]+d*N[1]+w*W[1]],wa=wall0(H,W);
  return[H(-4.6,2),H(-4.7,-6),H(-4.6,-15),H(-2.4,-22.5),...[10,8,6,4,2,0].map(i=>wa[i]).filter(p=>p[1]<H(0,-28)[1])].map(([r,z],i)=>rot(r,i<4?t*i/4:t,z+G,a)).concat([rot(363.9,t,177,a),rot(363.3,t,168,a),rot(361.8,t,156,a)])};
const v3=(a,b,f)=>a.map((x,i)=>x+(b[i]-x)*f), dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const round=(p,R,step=5)=>{const o=[p[0]];
  for(let i=1;i<p.length-1;i++){const la=dist(p[i-1],p[i]),lb=dist(p[i],p[i+1]),d=Math.min(R,.48*la,.48*lb),A=v3(p[i],p[i-1],d/la),B=v3(p[i],p[i+1],d/lb);for(let k=0;k<=8;k++){const u=k/8;o.push(A.map((x,q)=>x*(1-u)*(1-u)+p[i][q]*2*u*(1-u)+B[q]*u*u))}}o.push(p.at(-1));
  let L=0;const s=o.map((q,i)=>i?L+=dist(o[i-1],q):0),N=Math.max(4,Math.round(L/step)),out=[];let k=1;for(let i=0;i<=N;i++){const t=L*i/N;while(k<o.length-1&&s[k]<t)k++;out.push(v3(o[k-1],o[k],s[k]-s[k-1]<1e-9?0:Math.min(1,(t-s[k-1])/(s[k]-s[k-1]))))}return out};
const wires=[];
const wire=(name,dia,color,pts,R=12)=>{const p=round(pts,R).map(q=>q.map(x=>+x.toFixed(3)));wires.push({name,dia,color,pts:p});const sn='Path '+name;
  sketch.create({plane:'XY',name:sn});sketch.options({sketch_3d:true});sketch.spline3d.control_point({points:p});sketch.finish({});solid.pipe({path_sketch:sn,path:['w1'],diameter:dia,operation:'new',body_name:'WIRE '+name,name:'WIRE '+name})};
const arc=(r,a0,a1,z,m)=>Array.from({length:m+1},(_,i)=>P(r,a0+(a1-a0)*i/m,z));
wire('mains',5.9,'#4a5058',[[-99.1,-228,14],[-104,-229,13],[-107.7,-238,9],[-107.7,-258,7.6],[-107.7,-275,7.4],...arc(306,-109,-93,6.6,6),[-1,-317,6],[0,-324,5.4],[0,-346,5],[0,-385,5]]);
wire('24 V to controller',5.6,'#d23b32',[[-99.1,-207,14],[-104,-206,13],[-110,-196,9.5],[-110,-170,8.5],[-110,-150,7.6],[-113,-137,7],[-124,-124,6.4],[-137,-111,7],[-150,-103,11],[-166,-102,16],[-175,-99,17],[-175,-90.2,17]]);
wire('24 V to 5 V converter',3.4,'#f08c2e',[[-99.1,-188,14],[-102.5,-187,12.5],[-103.6,-178,9],[-103.6,-160,8],[-103,-148,7.4],[-94,-139,5.6],[-40,-139,5.6],[60,-139,5.6],[100,-139,5.8],[111,-136,6],[124,-124,6],[137,-111,6.4],[150,-98,8],[175,-94,12],[180,-90,13],[180,-83.6,13]],8);
wire('5 V to Raspberry Pi',4.4,'#f2c230',[[180,-26.4,13],[180,-21,12],[172,-10,8],[150,6,6.4],[143,30,5.8],[143,80,5.6],[144.5,98,5.6],[142.6,111.2,6],[126.9,126.9,6],[109.2,144.6,6.2],[95,170,7],[84,205,7],[66,224,8],[32,229,8.6],[21.3,226,8.65],[21.3,218.6,8.65]],8);
wire('effect strip',3.6,'#b04fd8',[[0,-333.2,29],[0,-332.6,22],[-1,-327,14.6],[-7,-314,13],...arc(306,-94,-110,13,6),[-114,-280,15.4],[-131,-262,15.4],[-155,-240,10],[-181.7,-215.7,6.2],[-198.7,-198.7,6],[-215.7,-181.7,6.2],[-232,-162,9],[-248,-140,15],[-263,-116,15.4],[-272,-90,10],[-273,0,6],[-273,60,7],[-264,98,12],[-246,106,16],[-240,100,17],[-240,90.2,17]]);
wire('effect converter',4.8,'#38b0a0',[[-160,90.2,17],[-160,97,16],[-152,104,10],[-141,107,6.8],[-124,124,6],[-107,139.5,6],[-95,133.5,5.9],[-60,133.2,5.9],[0,133.2,5.9],[60,133.2,5.9],[92,133.5,5.9],[102.9,138.3,6],[120.6,120.6,6],[136,105,6.4],[146,98,13],[165,94,14],[182,92,13.5],[185,89,13],[185,83.6,13]],7);
wire('board light',3.6,'#a8782c',[rot(353.3,0,158.75,135),rot(357,0,158.75,135),rot(360.2,.6,158,135),rot(361.8,1.8,154,135),rot(361.8,3.2,148,135),...legIn(3.4,135,1,3.4),[-227,177,13],[-224,160,21],[-214,130,21],[-204,110,18],[-200,100,17],[-200,90.2,17]],7);
const inner={1:[[168,228,9],[146,234,15],[124,238,15.6],[100,246,11],[60,248,6.5],[-40,246,6.5],[-86,230,8],[-104,206,14],[-106,191,19],[-102,183,19.6],[-93.2,182,19.6]],
 2:[[-168,228,9],[-146,228,15],[-124,217,15.6],[-115,202,14.4],[-114,176,11.6],[-110,158,11.4],[-93.2,155,11.4]],
 3:[[-236,-168,9],[-260,-140,15],[-275,-116,15.4],[-288,-80,9],[-290,0,6],[-288,60,7],[-277,104,14.4],[-262,126,15.6],[-240,152,12],[-224,173,7],[-215.7,181.7,6.2],[-198.7,198.7,6],[-181.7,215.7,6.4],[-162,214,10],[-144,208,15],[-126,200,15.8],[-119,184,18],[-116,167,19.6],[-107,156,19.6],[-93.2,155,19.6]],
 4:[[236,-168,9],[260,-140,15],[275,-116,15.4],[288,-80,9],[290,0,6],[288,60,7],[277,104,14.4],[262,126,15.6],[240,152,12],[224,173,7],[215.7,181.7,6.2],[198.7,198.7,6],[181.7,215.7,6.4],[164,216,10],[146,220,15],[124,226,15.6],[100,237,11],[60,240,6.5],[-40,238,6.5],[-80,219,6.5],[-96,201,8],[-102,189,11],[-100,182.5,11.4],[-93.2,182,11.4]]};
for(const i of[1,2,3,4]){const a=45+90*(i-1),t=i===2?-3.4:0;wire(`camera ${i}`,3.8,'#4f8ff0',[...camIn(210,37,.36,a,t),...legIn(t,a,[0,1,-1,-1,1][i],i===2?-3:0),...inner[i]],10)}
rb('REF USB-C plug',11,21.8,6.4,[21.3,207.6,8.65]);[[182,11.4],[182,19.6],[155,11.4],[155,19.6]].forEach(([y,z],i)=>rb(`REF USB plug ${i+1}`,37.8,14,7,[-74.1,y,z]));
fs.writeFileSync('out/wires.json',JSON.stringify(wires));}

const beds=[];for(const[k,ctr] of[['dark',90],['light',72]]){const nm=[];for(const[p,a,b] of[['inner',16,99],['treble',99,107],['outer',107,162],['double',162,170]]){const b1=`REF ${k} ${p}`;sect(b1,up(box(a,62,b,62.4)),ctr-9,ctr+9);nm.push(b1)}pat(nm,10,`REF ${k} beds`)}
fs.writeFileSync(process.argv[3]||'out/script.json',JSON.stringify(steps)); console.log(steps.length,'steps');
