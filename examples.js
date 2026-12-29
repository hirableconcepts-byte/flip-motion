// Example animation code. Each one runs through the same Code panel a person uses.
const EXAMPLES={
'Head turn':`// A real turn: every drawing is worked out from its own angle.
// yaw 0 = facing us, 90 = side view, 180 = back of the head.
const cx=W/2, S=W/576, INK='#1c1210', SKIN='#8a5636', HAIR='#1d1614', RED='#b3141d';
const rad=d=>d*Math.PI/180;
// head shape: at each height, how wide, how deep front and back
const rows=[[-132,10,20,22],[-126,42,50,58],[-112,68,76,90],[-90,84,92,112],[-60,93,99,122],[-30,95,101,122],[0,94,101,114],[30,90,101,98],[55,84,100,78],[78,74,99,55],[98,58,94,30],[112,38,84,4],[120,14,70,-22]];
function at(y){let i=0;while(i<rows.length-2&&rows[i+1][0]<y)i++;const a=rows[i],b=rows[i+1];let t=(y-a[0])/(b[0]-a[0]);t=Math.max(0,Math.min(1,t));return a.map((v,k)=>v+(b[k]-v)*t)}
function surf(y,f){ // f = angle round the head, 0 at the nose
  const [,w,df,db]=at(y),c=Math.cos(f),s=Math.sin(f);
  let z=c>0?c*df:c*Math.max(db,8);
  const n=Math.exp(-((f/.2)**2));
  if(y>-32&&y<34)z+=n*(y<18?(y+32)/50*30:(34-y)/16*30);
  if(y>=34&&y<72)z+=n*Math.max(0,1-Math.abs((y-52)/18))*10+Math.exp(-((f/.4)**2))*3;
  return [s*w,z]}
function bust(yaw,body,o){
  const j=()=>(Math.random()-.5)*1.5, hx=cx+o.x*S, hy=H*.40+o.y*S, tilt=o.tilt||0;
  const P=(x,y)=>{const a=tilt,q=x,r=y-120;return [hx+(q*Math.cos(a)-r*Math.sin(a))*S+j(),hy+(120+q*Math.sin(a)+r*Math.cos(a))*S+j()]};
  const rot=(x,z,a)=>[x*Math.cos(a)+z*Math.sin(a),z*Math.cos(a)-x*Math.sin(a)];
  const put=(y,f)=>{const [x,z]=surf(y,f),[X,Z]=rot(x,z,rad(yaw));return [X,Z]};
  // shoulders and shirt, turning later than the head
  const B=rad(body), ell=(w,d,a)=>Math.hypot(w*Math.cos(a),d*Math.sin(a));
  const bx=cx, by=H*.40+o.by*S, shift=Math.sin(B)*-14;
  const tr=[[150,64,56],[172,88,66],[194,140,76],[214,176,84],[250,196,92],[320,200,96],[420,196,98],[620,190,98],[800,188,98]];
  const L=[],R=[];for(const [y,w,d] of tr){const e=ell(w,d,B);L.push([bx+(shift-e)*S+j(),by+y*S+j()]);R.push([bx+(shift+e)*S+j(),by+y*S+j()])}
  shape([...L,...R.reverse()],{fill:RED});R.reverse();
  ink(L.slice(1),{color:INK,width:5});ink(R.slice(1),{color:INK,width:5});
  // sleeves folds
  for(const s of [-1,1]){const [X,Z]=rot(s*150,10,B);if(Math.abs(X)<ell(196,92,B)-8||Z>0){const q=X*.93+shift;ink([[bx+q*S,by+330*S],[bx+(q-s*6*Math.cos(B))*S,by+420*S+j()],[bx+(q-s*2)*S,by+540*S]],{color:INK,width:3.5})}}
  // neck
  const nk=[[30,48,50,-20],[96,49,50,-18],[138,51,51,-16],[184,64,58,-8]],nl=[],nr=[];
  nk.forEach(([y,w,d,z],i)=>{const e=ell(w,d,rad(i<3?yaw:body)),off=rot(0,z,rad(i<3?yaw:body))[0];const by2=i<3?hy:by,bx2=i<3?hx:bx+shift*S;nl.push([bx2+(off-e)*S,by2+y*S]);nr.push([bx2+(off+e)*S,by2+y*S])});
  shape([...nl,...nr.slice().reverse()],{fill:'#7a4a2d'});ink(nl,{color:INK,width:4});ink(nr,{color:INK,width:4});
  // collar
  const e=ell(66,58,B),front=Math.cos(B)>0,dip=front?26*Math.cos(B):-6;
  const col=[[-e,166],[-e*.6,180+dip*.6],[0,184+dip],[e*.6,180+dip*.6],[e,166]].map(([x,y])=>[bx+(shift+x)*S+j(),by+y*S]);
  if(!front){const up=[[e,158],[e*.5,150],[0,147],[-e*.5,150],[-e,158]].map(([x,y])=>[bx+(shift+x)*S,by+y*S]);shape([...col,...up],{fill:RED});ink([...up,...col.slice(0,1)],{color:INK,width:4})}
  ink(col,{color:INK,width:4});
  // outline of the head: widest points at every height
  const ys=[];for(let y=-132;y<=120;y+=6)ys.push(y);
  const l=[],r=[];for(const y of ys){let a=1e9,b=-1e9;for(let f=-180;f<180;f+=3){const X=put(y,rad(f))[0];a=Math.min(a,X);b=Math.max(b,X)}l.push([a,y]);r.push([b,y])}
  // part of the surface between two angles, as we see it from here
  const patch=(y0,y1,win)=>{const a=[],b=[];for(let y=y0;y<=y1;y+=6){const w=win(y);let lo=0,hi=0,n=0,best=0,s=0;for(let k=0;k<=90;k++){const f=-w+2*w*k/90,X=put(y,f)[0],X2=put(y,f+.02)[0];if(X2>=X-.02){if(!n)s=X;if(++n>best){best=n;lo=Math.min(s,X);hi=Math.max(s,X)}}else n=0}if(best>4&&hi-lo>3){a.push(P(lo,y));b.push(P(hi,y))}}return a.length>1?[...a,...b.reverse()]:null};
  
  shape([...l.map(p=>P(...p)),...r.slice().reverse().map(p=>P(...p))],{fill:SKIN});
  // hair covers all but the face; its edge travels round the skull
  const hairRows=ys.filter(y=>y<=(Math.cos(rad(yaw))<0?90:66)),win=y=>y<-78?0:y<-66?rad((y+78)/12*46):y<10?rad(62+(y+66)*.12):rad(86+(y-10)*.5);
  shape([...hairRows.map(y=>P(l[ys.indexOf(y)][0],y)),...hairRows.slice().reverse().map(y=>P(r[ys.indexOf(y)][0],y))],{fill:HAIR});
  const face=patch(-76,66,win);if(face)shape(face,{fill:SKIN});
  // short beard along the jaw
  const beard=patch(58,120,y=>rad(92));if(beard)shape(beard,{fill:HAIR});
  const chin=patch(38,68,y=>rad(y<56?66:66-(y-56)*3));if(chin)shape(chin,{fill:SKIN});
  // ears
  for(const s of [-1,1]){const [X,Z]=rot(s*95,-8,rad(yaw));if(Z>-24){const open=Math.max(.34,Math.abs(Math.sin(rad(yaw)))),w=19*open,k=s*Math.cos(rad(yaw))>=0?1:-1,ex=X+k*6;
    const ear=[];for(let a=0;a<=360;a+=30){const t=rad(a);ear.push(P(ex+Math.cos(t)*w,4+Math.sin(t)*(27-(Math.sin(t)>0?4:0))))}
    shape(ear,{fill:SKIN});ink(ear,{color:INK,width:3.5});ink([P(ex+w*.4,-12),P(ex-w*.3,-4),P(ex-w*.1,12)],{color:INK,width:2.5})}}
  // features are placed on the skull, then turned with it
  const on=(pts,lift)=>{const run=[];for(const [y,f] of pts){const [X,Z]=put(y,rad(f)),X2=put(y,rad(f+1.5))[0];if(X2>X-.05&&Z>0)run.push(P(X,y));}return run};
  const line=(pts,w,c)=>{const q=on(pts);if(q.length>1)ink(q,{color:c||INK,width:w})};
  for(const s of [-1,1]){
    const E=[[-9,14],[-15,20],[-18,27],[-16,34],[-10,40]].map(([y,f])=>[y,f*s]),U=[[-9,14],[-4,20],[-2,27],[-4,34],[-10,40]].map(([y,f])=>[y,f*s]);
    if(o.blink){line(U,5)}else{const a=on(E),b=on(U);if(a.length>2&&b.length>2){shape([...a,...b.slice().reverse()],{fill:'#fff7ef'});
      const g=27*s+o.look,q=on([[-9,g]]);if(q.length&&Math.cos(rad(yaw+g))>.3){const wide=Math.max(.35,Math.cos(rad(yaw+g))),c=[];for(let k=0;k<12;k++){const t=k/12*6.283;c.push([q[0][0]+Math.cos(t)*8*wide*S,q[0][1]+Math.sin(t)*8.5*S])}shape(c,{fill:INK})}
      }
      line(E,5);line(U,2.2)}
    line([[-31+o.brow,12],[-38+o.brow,20],[-40+o.brow,30],[-34+o.brow,43]].map(([y,f])=>[y,f*s]),8);
  }
  if(Math.cos(rad(yaw))>.35)line([[20,-13],[27,-9],[27,0],[27,9],[20,13]],3);
  line([[50,-24],[52,-12],[50,0],[52,12],[50,24]],4);
  line([[61,-10],[62,0],[61,10]],2.5);
  ink([...l.map(p=>P(...p))],{color:INK,width:4.6});ink([...r.map(p=>P(...p))],{color:INK,width:4.6});
  ink([P(l[0][0],l[0][1]),P((l[0][0]+r[0][0])/2,-134),P(r[0][0],r[0][1])],{color:INK,width:4.6});
}
// the acting: eyes go first, a small dip, then head, then shoulders, then settle
const go=[[0,0,{},10],[0,0,{look:9,brow:-3},4],[-6,-2,{y:7,blink:1,tilt:-.02},2],[4,-3,{y:12,blink:1,tilt:.02},2],[26,0,{y:11,look:9,x:5,tilt:.05},2],[52,10,{y:6,look:8,x:9,tilt:.05},2],[82,30,{y:0,look:6,x:10,tilt:.04},2],[112,62,{y:-4,x:7,tilt:.03},2],[142,98,{y:-5,x:3,tilt:.01},2],[166,134,{y:-2,x:-1,by:-2,tilt:-.01},2],[182,160,{y:1,x:-3,by:1,tilt:-.015},2],[186,176,{y:2,x:-2,by:2},3],[181,183,{y:1},3],[180,180,{},12]];
const back=[[180,180,{y:6},3],[160,178,{y:10,x:3,tilt:-.03},2],[130,168,{y:7,x:8,tilt:-.04},2],[96,140,{y:2,x:10,tilt:-.03,look:-6},2],[62,104,{y:-3,x:8,tilt:-.02,look:-8},2],[32,66,{y:-4,x:4,look:-8,blink:1},2],[8,34,{y:-1,x:0,look:-4},2],[-5,10,{y:2,x:-3,look:2,brow:-4},3],[-2,-4,{y:1,x:-1,brow:-3},3]];
for(const [yaw,body,o,hold] of [...go,...back]){frame(hold);layer('Ink');bust(yaw,body,{x:0,y:0,by:0,look:0,brow:0,...o})}
`,
'Bouncing ball':`// Squash, stretch and spacing: the first test every animator does.
const floor=H*.78, r=W*.11, top=H*.24;
for(let i=0;i<16;i++){
  const t=i/16, h=1-(2*t-1)**2;            // height through the bounce
  const y=floor-r-h*(floor-r-top);
  const near=h<.02, fast=Math.abs(2*t-1);
  const sx=near?1.35:1-.2*fast*(h<.85?1:0), sy=near?.66:1+.25*fast*(h<.85?1:0);
  frame(2);
  layer('Colour'); circle(W/2,near?floor-r*sy:y,r,{sx,sy,fill:'#d5121e'});
  layer('Ink');    circle(W/2,near?floor-r*sy:y,r,{sx,sy,line:'#1c1210',width:5});
  ink([[W*.2,floor],[W*.5,floor+3],[W*.8,floor]],{color:'#1c1210',width:4});
}
`};
