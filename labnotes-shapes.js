
(function(){

const C=.894,Y=.447;

const TONE={white:['#fafafa','#cdcdcd','#8f8f8f','#6f6f6f','#fff'],grey:['#9a9a9a','#767676','#585858','#1f1f1f','#c8c8c8'],orange:['#9a6bff','#7e58d1','#5c4099','#1d1033','#d6c2ff'],ghost:['#0c0c0c','#0c0c0c','#0c0c0c','#888','#888']};
const n=v=>v.toFixed(1);
const pts=a=>a.map(p=>p.map(n).join(',')).join(' ');
const dash=(tone,f)=>tone==='ghost'?'stroke="#888" stroke-width="1.6" stroke-dasharray="4 4"':(f?`stroke="${f}" stroke-width="3.6" stroke-linejoin="round"`:'');
const mark=(d,tone,w=3)=>(tone==='ghost'?'':`<path d="${d}" transform="translate(0 1.8)" fill="none" stroke="${TONE[tone][4]}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`)+`<path d="${d}" fill="none" stroke="${TONE[tone][3]}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const rim=(d,tone,w=1.5)=>tone==='ghost'?'':`<path d="${d}" fill="none" stroke="${TONE[tone][4]}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

function hull(P){P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];for(const p of P){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of P.slice().reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}return lo.slice(0,-1).concat(up.slice(0,-1))}
function cast(q,ring,h,tone){if(tone==='ghost')return '';const A=ring.map(([x,y])=>q(x,y,0)),B=ring.map(([x,y])=>q(x+h*.9,y+h*.3,0)),C2=ring.map(([x,y])=>q(x+h*1.5,y+h*.55,0));return `<polygon points="${pts(hull(A.concat(C2)))}" fill="#000" opacity=".3"/><polygon points="${pts(hull(A.concat(B)))}" fill="#000" opacity=".55"/>`}


const space=(cx,cy)=>(x,y,z)=>[cx+(x-y)*C,cy+(x+y)*Y-z];
const line=(q,list)=>'M'+list.map(p=>q(...p).map(n).join(' ')).join('L');
function box(cx,cy,size,h,tone){
 const a=size/2,t=TONE[tone],q=space(cx,cy);
 const faces=[[[q(-a,a,h),q(a,a,h),q(a,a,0),q(-a,a,0)],t[1]],[[q(a,a,h),q(a,-a,h),q(a,-a,0),q(a,a,0)],t[2]],[[q(-a,-a,h),q(a,-a,h),q(a,a,h),q(-a,a,h)],t[0]]];
 return faces.map(([p,f])=>`<polygon points="${pts(p)}" fill="${f}" ${dash(tone,f)}/>`).join('')+rim(line(q,[[-a,a,h],[a,a,h],[a,-a,h]]),tone)+rim(line(q,[[a,a,h],[a,a,0]]),tone,1.1);
}
function cylinder(cx,cy,r,h,tone,seams=true){
 const t=TONE[tone],ry=r/2,e=f=>dash(tone,f),top=cy-h;
 let o=`<path d="M${n(cx-r)} ${n(top)}V${n(cy)}A${n(r)} ${n(ry)} 0 0 0 ${n(cx+r)} ${n(cy)}V${n(top)}Z" fill="${t[1]}" ${e(t[1])}/>`
  +`<path d="M${n(cx)} ${n(top)}H${n(cx+r)}V${n(cy)}A${n(r)} ${n(ry)} 0 0 1 ${n(cx)} ${n(cy+ry)}Z" fill="${t[2]}" ${e(t[2])}/>`;

 (seams?[1,2]:[]).forEach(i=>o+=mark(`M${n(cx-r)} ${n(top+h*i/3)}A${n(r)} ${n(ry)} 0 0 0 ${n(cx+r)} ${n(top+h*i/3)}`,tone,3));
 return o+`<ellipse cx="${n(cx)}" cy="${n(top)}" rx="${n(r)}" ry="${n(ry)}" fill="${t[0]}" ${e(t[0])}/>`+rim(`M${n(cx-r)} ${n(top)}A${n(r)} ${n(ry)} 0 0 0 ${n(cx+r)} ${n(top)}`,tone);
}

function person(cx,cy,s,tone){
 const t=TONE[tone],e=f=>dash(tone,f),r=17*s,h=30*s,hr=15*s,hy=cy-h-hr*.92;
 let o=cylinder(cx,cy,r,h,tone,false);

 o+=`<circle cx="${n(cx)}" cy="${n(hy)}" r="${n(hr)}" fill="${t[1]}" ${e(t[1])}/>`
  +`<path d="M${n(cx)} ${n(hy-hr)}A${n(hr)} ${n(hr)} 0 0 1 ${n(cx)} ${n(hy+hr)}A${n(hr*.45)} ${n(hr)} 0 0 0 ${n(cx)} ${n(hy-hr)}Z" fill="${t[2]}"/>`
  +`<ellipse cx="${n(cx-hr*.35)}" cy="${n(hy-hr*.4)}" rx="${n(hr*.38)}" ry="${n(hr*.28)}" fill="${t[0]}" ${tone==='ghost'?'opacity="0"':''}/>`;
 return o;
}

const rect=(x,y,w,h,tone,rx=4)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" fill="${TONE[tone][0]}" ${tone==='ghost'?dash(tone):''}/>`;

const BLOCK={server:[42,60],balancer:[72,18],cache:[64,34],writer:[60,36],checker:[42,58],count:[20,18]};

function plate(q,A,tone){if(tone==='ghost')return '';const T=6;return `<polygon points="${pts([q(-A,A,0),q(A,A,0),q(A,A,-T),q(-A,A,-T)])}" fill="#4a4a4a"/><polygon points="${pts([q(A,A,0),q(A,-A,0),q(A,-A,-T),q(A,A,-T)])}" fill="#343434"/><polygon points="${pts([q(-A,-A,0),q(A,-A,0),q(A,A,0),q(-A,A,0)])}" fill="#262626"/>`}
function volume(kind,cx,cy,tone,s){
 const ring=(R,Nn=28)=>Array.from({length:Nn},(_,i)=>[R*Math.cos(i/Nn*6.2832),R*Math.sin(i/Nn*6.2832)]);
 if(kind==='database')return plate(space(cx,cy),27*s/1.264+9*s,tone)+cast(space(cx,cy),ring(27*s/1.264),38*s,tone)+cylinder(cx,cy,27*s,38*s,tone);
 if(kind==='person')return plate(space(cx,cy),17*s/1.264+9*s,tone)+cast(space(cx,cy),ring(17*s/1.264),30*s,tone)+person(cx,cy,s,tone);
 const size=BLOCK[kind][0]*s,h=BLOCK[kind][1]*s,a=size/2,q=space(cx,cy);
 let o=(kind==='count'||kind==='balancer'?'':plate(q,a+9*s,tone))+cast(q,[[-a,-a],[a,-a],[a,a],[-a,a]],h,tone)+box(cx,cy,size,h,tone);
 const face=(z,from,to)=>mark(line(q,[[from*a,a,z*h],[to*a,a,z*h]]),tone,4*s);
 if(kind==='server')o+=face(.78,-.58,.58)+face(.52,-.58,.58)+face(.26,-.58,.58);
 if(kind==='writer')o+=face(.72,-.6,.6)+face(.5,-.6,.6)+face(.28,-.6,.15);
 if(kind==='checker'){const c=q(0,0,h);o+=`<ellipse cx="${n(c[0])}" cy="${n(c[1])}" rx="${n(a*.55*1.264)}" ry="${n(a*.55*.632)}" fill="none" stroke="${TONE[tone][3]}" stroke-width="${n(3.4*s)}"/>`}
 if(kind==='checker')o+=mark(line(q,[[-.5*a,a,.52*h],[-.1*a,a,.26*h],[.6*a,a,.74*h]]),tone,5*s);
 if(kind==='cache')o+=mark(line(q,[[-.72*a,a,.8*h],[.72*a,a,.8*h],[.72*a,a,.18*h],[-.72*a,a,.18*h],[-.72*a,a,.8*h]]),tone,2.6*s)+face(.5,-.26,.26);
 if(kind==='balancer')o+=mark(line(q,[[-.72*a,-.72*a,h],[0,0,h],[0,.7*a,h]])+line(q,[[-.2*a,.46*a,h],[0,.7*a,h],[.2*a,.46*a,h]])+line(q,[[0,0,h],[.7*a,0,h]])+line(q,[[.46*a,-.2*a,h],[.7*a,0,h],[.46*a,.2*a,h]]),tone,4.2*s);
 return o;
}

function front(kind,cx,cy,tone,s){
 const L=d=>mark(d,tone,3*s),P=(x,y)=>`${n(cx+x*s)} ${n(cy+y*s)}`,R=(x,y,w,h,rx)=>rect(cx+x*s,cy+y*s,w*s,h*s,tone,rx*s);
 if(kind==='database')return [0,1,2].map(i=>R(-26,-44+i*15,52,13,6)).join('');
 if(kind==='person')return `<circle cx="${n(cx)}" cy="${n(cy-34*s)}" r="${n(10*s)}" fill="${TONE[tone][0]}" ${tone==='ghost'?dash(tone):''}/><path d="M${P(-15,0)}C${P(-15,-26)} ${P(15,-26)} ${P(15,0)}Z" fill="${TONE[tone][0]}" ${tone==='ghost'?dash(tone):''}/>`;
 if(kind==='server')return R(-18,-58,36,58,4)+L([-46,-34,-22].map(y=>`M${P(-10,y)}H${n(cx+10*s)}`).join(''));
 if(kind==='writer')return R(-25,-48,50,48,4)+L(`M${P(-14,-34)}H${n(cx+14*s)}M${P(-14,-24)}H${n(cx+14*s)}M${P(-14,-14)}H${n(cx+2*s)}`);
 if(kind==='checker')return R(-25,-48,50,48,4)+L(`M${P(-12,-24)}L${P(-3,-15)}L${P(14,-34)}`);
 if(kind==='cache')return R(-32,-34,64,34,4)+L(`M${P(-22,-25)}H${n(cx+22*s)}V${n(cy-9*s)}H${n(cx-22*s)}ZM${P(-7,-17)}H${n(cx+7*s)}`);
 if(kind==='balancer')return R(-34,-22,68,22,4)+L(`M${P(-20,-11)}H${n(cx-2*s)}L${P(20,-17)}M${P(-2,-11)}H${n(cx+20*s)}M${P(-2,-11)}L${P(20,-5)}`);
 return R(-9,-18,18,18,2);
}
window.LN={C,box,cylinder,pts,shape:(kind,cx,cy,tone='white',s=1,flat=false)=>(flat?front:volume)(kind,cx,cy,tone,s)};
})();
