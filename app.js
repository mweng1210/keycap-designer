{
const $=id=>document.getElementById(id);
const U=19.05;
const KW=22.5*U, KH=6.5*U;
const FONT='Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';

/* ---------- state ---------- */
const PRE={
  cherry:{si:2.75,sb:2.4,sf:3.1,gap:0.85,h:[9.4,7.6,7.4,7.9]},
  oem:{si:2.6,sb:2.4,sf:3.4,gap:0.85,h:[11.9,9.6,8.9,9.7]},
  xda:{si:2.0,sb:2.0,sf:2.0,gap:0.85,h:[9.1,9.1,9.1,9.1]},
  dsa:{si:2.75,sb:2.75,sf:2.75,gap:0.85,h:[7.6,7.6,7.6,7.6]}
};
const S={prof:'cherry',...JSON.parse(JSON.stringify(PRE.cherry)),mode:'proj',fit:'cover',zoom:100,ox:0,oy:0,bg:'#dfeaf8',
  leg:'enko',pos:'tl',ls:3.4,lc:'#1f3a68',ol:true,oc:'#ffffff',ko:true,dpi:300,bleed:1,sheet:'mg',labels:true,cs:'#d6e2f2',ghost:true,tpl:'mg',bleed:0};
let SRC=null; // {full,prev}
let sel=null;

/* ---------- 108 key layout ---------- */
const KEYS=[];
const add=(id,label,x,y,w=1,h=1,ko)=>KEYS.push({id,label,x,y,w,h,ko,img:null,txt:'',hide:false});
add('Esc','Esc',0,0);
['F1','F2','F3','F4'].forEach((f,i)=>add(f,f,2+i,0));
['F5','F6','F7','F8'].forEach((f,i)=>add(f,f,6.5+i,0));
['F9','F10','F11','F12'].forEach((f,i)=>add(f,f,11+i,0));
add('PrtSc','PrtSc',15.25,0);add('ScrLk','ScrLk',16.25,0);add('Pause','Pause',17.25,0);
add('Mute','Mute',18.5,0);add('VolDown','Vol−',19.5,0);add('VolUp','Vol+',20.5,0);add('Calc','Calc',21.5,0);
const r1=[['Grave','`'],['1','1'],['2','2'],['3','3'],['4','4'],['5','5'],['6','6'],['7','7'],['8','8'],['9','9'],['0','0'],['Minus','-'],['Equal','=']];
r1.forEach(([id,l],i)=>add(id,l,i,1.5));add('Backspace','Backspace',13,1.5,2);
add('Insert','Ins',15.25,1.5);add('Home','Home',16.25,1.5);add('PgUp','PgUp',17.25,1.5);
add('NumLock','Num',18.5,1.5);add('NumDiv','/',19.5,1.5);add('NumMul','*',20.5,1.5);add('NumSub','-',21.5,1.5);
const HG={Q:'ㅂ',W:'ㅈ',E:'ㄷ',R:'ㄱ',T:'ㅅ',Y:'ㅛ',U:'ㅕ',I:'ㅑ',O:'ㅐ',P:'ㅔ',A:'ㅁ',S:'ㄴ',D:'ㅇ',F:'ㄹ',G:'ㅎ',H:'ㅗ',J:'ㅓ',K:'ㅏ',L:'ㅣ',Z:'ㅋ',X:'ㅌ',C:'ㅊ',V:'ㅍ',B:'ㅠ',N:'ㅜ',M:'ㅡ'};
add('Tab','Tab',0,2.5,1.5);
[...'QWERTYUIOP'].forEach((c,i)=>add(c,c,1.5+i,2.5,1,1,HG[c]));
add('LBracket','[',11.5,2.5);add('RBracket',']',12.5,2.5);add('Backslash','\\',13.5,2.5,1.5);
add('Delete','Del',15.25,2.5);add('End','End',16.25,2.5);add('PgDn','PgDn',17.25,2.5);
add('Num7','7',18.5,2.5);add('Num8','8',19.5,2.5);add('Num9','9',20.5,2.5);add('NumAdd','+',21.5,2.5,1,2);
add('Caps','Caps',0,3.5,1.75);
[...'ASDFGHJKL'].forEach((c,i)=>add(c,c,1.75+i,3.5,1,1,HG[c]));
add('Semicolon',';',10.75,3.5);add('Quote',"'",11.75,3.5);add('Enter','Enter',12.75,3.5,2.25);
add('Num4','4',18.5,3.5);add('Num5','5',19.5,3.5);add('Num6','6',20.5,3.5);
add('LShift','Shift',0,4.5,2.25);
[...'ZXCVBNM'].forEach((c,i)=>add(c,c,2.25+i,4.5,1,1,HG[c]));
add('Comma',',',9.25,4.5);add('Period','.',10.25,4.5);add('Slash','/',11.25,4.5);add('RShift','Shift',12.25,4.5,2.75);
add('Up','↑',16.25,4.5);
add('Num1','1',18.5,4.5);add('Num2','2',19.5,4.5);add('Num3','3',20.5,4.5);add('NumEnter','Enter',21.5,4.5,1,2);
add('LCtrl','Ctrl',0,5.5,1.25);add('LWin','Win',1.25,5.5,1.25);add('LAlt','Alt',2.5,5.5,1.25);add('Space','',3.75,5.5,6.25);
add('RAlt','Alt',10,5.5,1.25);add('RWin','Win',11.25,5.5,1.25);add('Menu','Menu',12.5,5.5,1.25);add('RCtrl','Ctrl',13.75,5.5,1.25);
add('Left','←',15.25,5.5);add('Down','↓',16.25,5.5);add('Right','→',17.25,5.5);
add('Num0','0',18.5,5.5,2);add('NumDot','.',20.5,5.5);
KEYS.forEach((k,i)=>k.i=i);
$('kc').textContent=KEYS.length;

const row=k=>k.y<2?0:k.y<3?1:k.y<4?2:3;
const ROWN=['R4','R3','R2','R1'];
const rowName=k=>ROWN[row(k)];
const uStr=k=>`${k.w}u${k.h>1?' x '+k.h+'u':''}`;
function label(k){
  if(k.txt) return k.txt;
  if(S.ko&&k.id==='RAlt') return '한/영';
  if(S.ko&&k.id==='RCtrl') return '한자';
  return k.label;
}

/* ---------- groups ---------- */
const GROUPS=[
  {id:'esc',name:'Esc',ids:['Esc']},
  {id:'fn',name:'F키',ids:['F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12']},
  {id:'num',name:'숫자열',ids:['1','2','3','4','5','6','7','8','9','0','Minus','Equal']},
  {id:'alpha',name:'문자키',ids:[]},
  {id:'lmod',name:'좌측 특수키',ids:['Grave','Tab','Caps','LShift','LCtrl','LWin','LAlt']},
  {id:'rmod',name:'우측 특수키',ids:['Backspace','Backslash','Enter','RShift','RAlt','RWin','Menu','RCtrl']},
  {id:'space',name:'스페이스바',ids:['Space']},
  {id:'arrow',name:'방향키',ids:['Up','Left','Down','Right']},
  {id:'nav',name:'방향키 위 6키',ids:['Insert','Home','PgUp','Delete','End','PgDn']},
  {id:'sys',name:'PrtSc·ScrLk·Pause',ids:['PrtSc','ScrLk','Pause']},
  {id:'pad',name:'넘패드',ids:['NumLock','NumDiv','NumMul','NumSub','Num7','Num8','Num9','NumAdd','Num4','Num5','Num6','Num1','Num2','Num3','NumEnter','Num0','NumDot']},
  {id:'media',name:'넘패드 위 4키',ids:['Mute','VolDown','VolUp','Calc']}
];
GROUPS.forEach(g=>Object.assign(g,{mode:'global',img:null,color:'#cfe3fb',lc:null,hide:false,keys:[]}));
const alpha=GROUPS.find(g=>g.id==='alpha');
KEYS.forEach(k=>{k.g=GROUPS.find(g=>g.ids.includes(k.id))||alpha;k.g.keys.push(k)});
let curG=GROUPS[0],gShow=false;
const custom=g=>g.mode!=='global'||g.lc||g.hide;
function groupBB(){for(const g of GROUPS){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(const k of g.keys){const q=geom(k);x0=Math.min(x0,q.bx);y0=Math.min(y0,q.by);x1=Math.max(x1,q.bx+q.bw);y1=Math.max(y1,q.by+q.bh)}
  const m=10;g.bb={x:x0-m,y:y0-m,w:x1-x0+2*m,h:y1-y0+2*m}}}

/* ---------- geometry ---------- */
function geom(k){
  const bw=k.w*U-S.gap, bh=k.h*U-S.gap, bx=k.x*U+S.gap/2, by=k.y*U+S.gap/2;
  const H=S.h[row(k)], si=S.si, sb=S.sb, sf=S.sf;
  const tx=bx+si, ty=by+sb, tw=bw-2*si, th=bh-sb-sf;
  return {bx,by,bw,bh,tx,ty,tw,th,H,si,sb,sf,sL:Math.hypot(si,H),sB:Math.hypot(sb,H),sF:Math.hypot(sf,H)};
}
/* Monstargear 5-side dye-sub template (2025-12-24 customer file), per key in mm:
   [outer x, outer y on their artboard, outer W, outer H, top-face left, top-face top, top-face W, top-face H].
   Outer = print area (green), top face = green inner line, safe area = top face inset 1.2mm (red). */
const MG={"Esc":[92.234,19.387,26.856,27.098,7.624,7.017,11.609,13.065],"F1":[153.871,19.387,26.856,27.098,7.624,7.017,11.609,13.065],"F2":[184.344,19.387,26.856,27.098,7.624,7.017,11.609,13.065],"F3":[215.202,19.387,26.856,27.098,7.623,7.017,11.609,13.065],"F4":[245.672,19.387,26.856,27.098,7.623,7.017,11.609,13.065],"F5":[286.687,19.387,26.856,27.098,7.624,7.017,11.609,13.065],"F6":[317.674,19.387,26.856,27.098,7.623,7.017,11.609,13.065],"F7":[348.144,19.387,26.856,27.098,7.624,7.017,11.609,13.065],"F8":[378.617,19.387,26.856,27.098,7.624,7.017,11.609,13.065],"F9":[418.608,19.387,26.856,27.098,7.624,7.017,11.609,13.065],"F10":[449.695,19.387,26.856,27.098,7.624,7.017,11.609,13.065],"F11":[479.997,19.387,26.856,27.098,7.624,7.017,11.609,13.065],"F12":[512.668,19.387,26.856,27.098,7.623,7.017,11.609,13.065],"PrtSc":[595.914,19.387,26.856,27.098,7.624,7.017,11.609,13.065],"ScrLk":[626.847,19.387,26.856,27.098,7.623,7.017,11.609,13.065],"Pause":[658.046,19.387,26.856,27.098,7.623,7.017,11.609,13.065],"Mute":[700.725,19.387,26.856,27.098,7.624,7.017,11.609,13.065],"VolDown":[731.68,19.387,26.856,27.098,7.624,7.017,11.609,13.065],"VolUp":[762.877,19.387,26.856,27.098,7.624,7.017,11.609,13.065],"Calc":[794.139,19.387,26.856,27.098,7.623,7.017,11.609,13.065],"Grave":[92.577,55.185,26.856,27.098,7.623,7.017,11.609,13.065],"1":[123.05,55.185,26.856,27.098,7.623,7.017,11.609,13.065],"2":[153.907,55.185,26.856,27.098,7.624,7.017,11.609,13.065],"3":[184.377,55.185,26.856,27.098,7.624,7.017,11.609,13.065],"4":[215.243,55.185,26.856,27.098,7.624,7.017,11.609,13.065],"5":[245.716,55.185,26.856,27.098,7.624,7.017,11.609,13.065],"6":[276.574,55.185,26.856,27.098,7.623,7.017,11.609,13.065],"7":[307.044,55.185,26.856,27.098,7.624,7.017,11.609,13.065],"8":[337.545,55.185,26.856,27.098,7.623,7.017,11.609,13.065],"9":[368.018,55.185,26.856,27.098,7.624,7.017,11.609,13.065],"0":[398.875,55.185,26.856,27.098,7.624,7.017,11.609,13.065],"Minus":[429.345,55.185,26.856,27.098,7.624,7.017,11.609,13.065],"Equal":[460.248,55.185,26.856,27.098,7.624,7.017,11.609,13.065],"Backspace":[491.151,55.644,47.644,28.737,9.785,6.558,29.927,12.517],"Insert":[595.914,55.185,26.856,27.098,7.624,7.017,11.609,13.065],"Home":[626.847,55.185,26.856,27.098,7.623,7.017,11.609,13.065],"PgUp":[658.046,55.185,26.856,27.098,7.623,7.017,11.609,13.065],"NumLock":[700.725,55.185,26.856,27.098,7.624,7.017,11.609,13.065],"NumDiv":[731.68,55.185,26.856,27.098,7.624,7.017,11.609,13.065],"NumMul":[762.877,55.185,26.856,27.098,7.624,7.017,11.609,13.065],"NumSub":[794.139,55.185,26.856,27.098,7.623,7.017,11.609,13.065],"Tab":[93.354,94.765,36.524,27.872,8.519,6.486,20.316,13.556],"Q":[135.455,94.765,26.212,26.212,7.41,6.432,11.391,13.349],"W":[166.313,94.765,26.212,26.212,7.41,6.432,11.391,13.349],"E":[196.783,94.765,26.212,26.212,7.41,6.432,11.391,13.349],"R":[227.649,94.765,26.212,26.212,7.41,6.432,11.391,13.349],"T":[258.121,94.765,26.212,26.212,7.411,6.432,11.391,13.349],"Y":[288.979,94.765,26.212,26.212,7.411,6.432,11.391,13.349],"U":[319.449,94.765,26.212,26.212,7.411,6.432,11.391,13.349],"I":[349.95,94.765,26.212,26.212,7.411,6.432,11.391,13.349],"O":[380.423,94.765,26.212,26.212,7.411,6.432,11.391,13.349],"P":[411.281,94.765,26.212,26.212,7.41,6.432,11.391,13.349],"LBracket":[441.751,94.765,26.212,26.212,7.41,6.432,11.391,13.349],"RBracket":[471.098,94.765,26.212,26.212,7.411,6.432,11.391,13.349],"Backslash":[502.271,94.711,36.524,27.872,8.519,6.486,20.316,13.556],"Delete":[596.236,94.765,26.212,26.212,7.411,6.432,11.391,13.349],"End":[627.169,94.765,26.212,26.212,7.41,6.432,11.391,13.349],"PgDn":[658.368,94.765,26.212,26.212,7.41,6.432,11.391,13.349],"Num7":[701.047,94.765,26.212,26.212,7.411,6.432,11.391,13.349],"Num8":[732.002,94.765,26.212,26.212,7.41,6.432,11.391,13.349],"Num9":[763.199,94.765,26.212,26.212,7.411,6.432,11.391,13.349],"NumAdd":[794.906,94.765,25.493,44.775,6.652,6.272,11.407,31.801],"Caps":[93.354,133.017,41.207,27.81,8.383,5.93,25.285,13.767],"A":[140.348,133.017,26.212,26.212,7.41,6.432,11.391,13.349],"S":[172.509,133.017,26.212,26.212,7.41,6.432,11.391,13.349],"D":[203.755,133.017,26.212,26.212,7.411,6.432,11.391,13.349],"F":[235.625,133.017,26.212,26.212,7.41,6.432,11.391,13.349],"G":[266.331,133.017,26.212,26.212,7.41,6.432,11.391,13.349],"H":[297.426,133.017,26.212,26.212,7.41,6.432,11.391,13.349],"J":[328.59,133.017,26.212,26.212,7.41,6.432,11.391,13.349],"K":[359.78,133.017,26.212,26.212,7.411,6.432,11.391,13.349],"L":[390.99,133.017,26.212,26.212,7.411,6.432,11.391,13.349],"Semicolon":[423.224,133.017,26.212,26.212,7.411,6.432,11.391,13.349],"Quote":[455.45,133.017,26.212,26.212,7.41,6.432,11.391,13.349],"Enter":[487.068,133.076,51.727,27.439,8.655,6.373,35.249,13.014],"Num4":[701.047,133.017,26.212,26.212,7.411,6.432,11.391,13.349],"Num5":[732.002,133.017,26.212,26.212,7.41,6.432,11.391,13.349],"Num6":[763.199,133.017,26.212,26.212,7.411,6.432,11.391,13.349],"LShift":[93.354,172.744,52.265,26.281,8.552,5.861,34.828,12.795],"Z":[153.719,172.659,25.423,24.927,6.862,5.976,11.698,12.975],"X":[184.934,172.659,25.423,24.927,6.861,5.976,11.698,12.975],"C":[216.832,172.659,25.423,24.927,6.862,5.976,11.698,12.975],"V":[248.743,172.659,25.423,24.927,6.861,5.976,11.698,12.975],"B":[280.274,172.659,25.423,24.927,6.862,5.976,11.698,12.975],"N":[311.273,172.659,25.423,24.927,6.862,5.976,11.698,12.975],"M":[342.437,172.659,25.423,24.927,6.862,5.976,11.698,12.975],"Comma":[375.578,172.659,25.423,24.927,6.862,5.976,11.698,12.975],"Period":[406.249,172.659,25.423,24.927,6.862,5.976,11.698,12.975],"Slash":[439.969,172.659,25.423,24.927,6.863,5.976,11.698,12.975],"RShift":[478.392,172.134,60.403,28.098,8.317,6.501,43.712,13.148],"Up":[627.563,172.659,25.423,24.927,6.862,5.976,11.698,12.975],"Num1":[701.442,172.659,25.423,24.927,6.862,5.976,11.698,12.975],"Num2":[732.397,172.659,25.423,24.927,6.862,5.976,11.698,12.975],"Num3":[763.594,172.659,25.423,24.927,6.862,5.976,11.698,12.975],"NumEnter":[794.906,175.199,25.493,44.775,6.652,6.272,11.407,31.801],"LCtrl":[95.524,212.154,32.909,27.625,8.617,6.758,15.645,12.663],"LWin":[140.451,212.063,32.909,27.625,8.616,6.758,15.645,12.663],"LAlt":[185.377,212.245,32.909,27.625,8.617,6.758,15.645,12.663],"Space":[233.043,211.043,128.527,29.664,8.9,7.809,111.958,12.955],"RAlt":[373.442,212.245,32.909,27.625,8.617,6.758,15.645,12.663],"RWin":[417.59,212.245,32.909,27.625,8.617,6.758,15.645,12.663],"Menu":[461.738,212.245,32.909,27.625,8.617,6.758,15.645,12.663],"RCtrl":[505.886,212.245,32.909,27.625,8.617,6.758,15.645,12.663],"Left":[596.631,213.594,25.423,24.927,6.862,5.976,11.698,12.975],"Down":[627.563,213.594,25.423,24.927,6.862,5.976,11.698,12.975],"Right":[658.762,213.594,25.423,24.927,6.862,5.976,11.698,12.975],"Num0":[703.844,213.362,46.041,27.563,8.058,6.994,29.643,12.729],"NumDot":[763.594,213.594,25.423,24.927,6.862,5.976,11.698,12.975]};
const MGPAGE=[1263.82,597.0],SAFE=1.2;
/* rectangular net: top face in the middle, side bands around it, corners filled */
function net(g,bl,k){
  const {tx,ty,si,sb,sf,sL,sB,sF}=g,T=S.tpl==='mg'&&k&&MG[k.id];
  let W0,H0,l,t,tw,th;
  if(T){[,,W0,H0,l,t,tw,th]=T}else{tw=g.tw;th=g.th;l=sL;t=sB;W0=tw+2*sL;H0=th+sB+sF}
  const r=W0-l-tw,b=H0-t-th,Lx=bl+l,Ly=bl+t,pr=S.mode==='proj';
  const kl=Math.max(pr?si/l:1,1e-3),kr=Math.max(pr?si/r:1,1e-3),kb=Math.max(pr?sb/t:1,1e-3),kf=Math.max(pr?sf/b:1,1e-3);
  const X0=bl,X3=bl+W0,Y0=bl,Y3=bl+H0;
  return {Lx,Ly,X0,X3,Y0,Y3,W:X3+bl,H:Y3+bl,bl,tw,th,sB:t,sF:b,tpl:!!T,
    xs:[{a:0,b:Lx,k:kl,an:Lx,ap:tx},{a:Lx,b:Lx+tw,k:g.tw/tw,an:Lx,ap:tx},{a:Lx+tw,b:X3+bl,k:kr,an:Lx+tw,ap:tx+g.tw}],
    ys:[{a:0,b:Ly,k:kb,an:Ly,ap:ty},{a:Ly,b:Ly+th,k:g.th/th,an:Ly,ap:ty},{a:Ly+th,b:Y3+bl,k:kf,an:Ly+th,ap:ty+g.th}]};
}
/* how each 3D face of the cap takes its part of the rectangle (corners split on the diagonal) */
function uvFaces(n){
  const {Lx,Ly,X0,X3,Y0,Y3,tw,th}=n;
  return {top:[[Lx,Ly],[Lx+tw,Ly],[Lx+tw,Ly+th],[Lx,Ly+th]],
    back:[[Lx,Ly],[Lx+tw,Ly],[X3,Y0],[X0,Y0]],
    front:[[Lx+tw,Ly+th],[Lx,Ly+th],[X0,Y3],[X3,Y3]],
    left:[[Lx,Ly+th],[Lx,Ly],[X0,Y0],[X0,Y3]],
    right:[[Lx+tw,Ly],[Lx+tw,Ly+th],[X3,Y3],[X3,Y0]]};
}
const path=(ctx,p)=>{ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath()};

/* ---------- artwork in plan space ---------- */
function dimsOf(im){return [im.naturalWidth||im.width,im.naturalHeight||im.height]}
function imgRect(){
  if(!SRC)return null;const [iw,ih]=dimsOf(SRC.full);let w,h;
  if(S.fit==='stretch'){w=KW;h=KH}else{const sc=S.fit==='cover'?Math.max(KW/iw,KH/ih):Math.min(KW/iw,KH/ih);w=iw*sc;h=ih*sc}
  const z=S.zoom/100;w*=z;h*=z;return {x:(KW-w)/2+S.ox,y:(KH-h)/2+S.oy,w,h};
}
function cover(ctx,im,R){const [iw,ih]=dimsOf(im),sc=Math.max(R.w/iw,R.h/ih);ctx.drawImage(im,R.x+(R.w-iw*sc)/2,R.y+(R.h-ih*sc)/2,iw*sc,ih*sc)}
const bgOf=k=>!k.img&&k.g.mode==='color'?k.g.color:S.bg;
function drawPlan(ctx,k,g,hi){
  if(k.img){
    const R=S.mode==='proj'?{x:g.bx,y:g.by,w:g.bw,h:g.bh}:{x:g.tx-g.sL,y:g.ty-g.sB,w:g.tw+2*g.sL,h:g.th+g.sB+g.sF};
    cover(ctx,hi?k.img.full:k.img.prev,R);return;
  }
  const G=k.g;
  if(G.mode==='color')return;
  if(G.mode==='image'){if(G.img)cover(ctx,hi?G.img.full:G.img.prev,G.bb);return}
  const r=imgRect();if(r)ctx.drawImage(hi?SRC.full:SRC.prev,r.x,r.y,r.w,r.h);
}
let LC='#fff';
function text(ctx,str,x,y,size,align,base,maxW){
  const F=20;ctx.save();ctx.translate(x,y);ctx.scale(1/F,1/F);
  const lines=str.split('\n');let fs=size*F;
  ctx.font=`700 ${fs}px ${FONT}`;
  const w=Math.max(...lines.map(l=>ctx.measureText(l).width));
  if(w>maxW*F){fs*=maxW*F/w;ctx.font=`700 ${fs}px ${FONT}`}
  ctx.textAlign=align;ctx.textBaseline='middle';ctx.lineJoin='round';
  const lh=fs*1.08,tot=lh*(lines.length-1);
  let y0=base==='top'?fs*.55:base==='bottom'?-fs*.55-tot:-tot/2;
  lines.forEach((l,i)=>{const yy=y0+i*lh;
    if(S.ol){ctx.lineWidth=fs*.2;ctx.strokeStyle=S.oc;ctx.strokeText(l,0,yy)}
    ctx.fillStyle=LC;ctx.fillText(l,0,yy)});
  ctx.restore();
}
function legends(ctx,k,n){
  if(k.hide||k.g.hide)return;if(S.leg==='none'&&!k.txt)return;
  const p=label(k);const s2=S.leg==='enko'&&!k.txt?k.ko||'':'';
  if(!p&&!s2)return;
  LC=k.g.lc||S.lc;
  const {Lx,Ly,tw,th,sF}=n,pad=SAFE+.2;
  let sz=S.ls*(p.length>3?.6:p.length>1?.78:1);
  if(S.pos==='front'){
    const fs=Math.min(S.ls*.8,sF*.42),cy=Ly+th+sF*.42;
    if(s2){text(ctx,p,Lx+tw/2-fs*.15,cy,Math.min(sz,fs),'right','mid',tw/2-pad);text(ctx,s2,Lx+tw/2+fs*.3,cy,fs,'left','mid',tw/2-pad)}
    else text(ctx,p,Lx+tw/2,cy,Math.min(sz,fs*1.1),'center','mid',tw-2*pad);
  }else if(S.pos==='center'){
    if(s2){text(ctx,p,Lx+tw/2,Ly+th*.38,sz,'center','mid',tw-2*pad);text(ctx,s2,Lx+tw/2,Ly+th*.72,S.ls*.72,'center','mid',tw-2*pad)}
    else text(ctx,p,Lx+tw/2,Ly+th/2,sz,'center','mid',tw-2*pad);
  }else{
    text(ctx,p,Lx+pad,Ly+pad,sz,'left','top',tw-2*pad);
    if(s2)text(ctx,s2,Lx+tw-pad,Ly+th-pad,S.ls*.8,'right','bottom',tw-2*pad);
  }
}
/* ctx is in mm, origin at the net's corner (bleed included) */
const ORD=[[0,0],[2,0],[0,2],[2,2],[1,0],[1,2],[0,1],[2,1],[1,1]];
function renderNet(ctx,k,bl,hi,leg=true){
  const g=geom(k),n=net(g,bl,k),o=.12;
  ctx.fillStyle=bgOf(k);ctx.fillRect(0,0,n.W,n.H);
  for(const [i,j] of ORD){const X=n.xs[i],Y=n.ys[j];
    const x0=X.a-(i>0?o:0),x1=X.b+(i<2?o:0),y0=Y.a-(j>0?o:0),y1=Y.b+(j<2?o:0);
    ctx.save();ctx.beginPath();ctx.rect(x0,y0,x1-x0,y1-y0);ctx.clip();
    const a=X.k,d=Y.k,e=X.ap-X.k*X.an,f=Y.ap-Y.k*Y.an;
    ctx.transform(1/a,0,0,1/d,-e/a,-f/d);drawPlan(ctx,k,g,hi);ctx.restore();
  }
  if(leg)legends(ctx,k,n);
  return {g,n};
}

/* ---------- sample artwork ---------- */
function sample(){
  const c=document.createElement('canvas');c.width=3000;c.height=Math.round(3000*KH/KW);const x=c.getContext('2d'),W=c.width,H=c.height;
  const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#a9d2fb');gr.addColorStop(.5,'#d7ebff');gr.addColorStop(1,'#f4f9ff');
  x.fillStyle=gr;x.fillRect(0,0,W,H);
  const sg=x.createRadialGradient(W*.72,H*.3,10,W*.72,H*.3,H*.5);sg.addColorStop(0,'rgba(255,255,255,.95)');sg.addColorStop(.25,'rgba(255,255,255,.6)');sg.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=sg;x.fillRect(0,0,W,H);
  const cloud=(cx,cy,s)=>{x.fillStyle='rgba(255,255,255,.85)';[[0,0,1],[.9,.15,.8],[-.9,.18,.75],[.35,-.35,.7],[-.4,-.25,.6]].forEach(([dx,dy,r])=>{x.beginPath();x.arc(cx+dx*s,cy+dy*s,r*s,0,7);x.fill()})};
  cloud(W*.18,H*.2,H*.07);cloud(W*.46,H*.13,H*.05);cloud(W*.88,H*.22,H*.06);
  const cols=['#bcdcfb','#93c2f4','#6ea6ea','#4f88dc'];
  cols.forEach((cl,j)=>{x.fillStyle=cl;x.beginPath();x.moveTo(0,H);
    for(let px=0;px<=W;px+=20){const yy=H*(.5+j*.13)+Math.sin(px/(300-j*35)+j*1.9)*H*(.06-j*.008)+Math.sin(px/110+j)*H*.012;x.lineTo(px,yy)}
    x.lineTo(W,H);x.fill()});
  return c;
}
function prevOf(im,max){
  const [w,h]=dimsOf(im),s=Math.min(1,max/Math.max(w,h));if(s===1)return im;
  const c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c;
}
function loadFile(file){
  return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=u});
}

/* ---------- toast ---------- */
let tt;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3600)}

/* ---------- 3D ---------- */
const T3={ok:false};
const AB=0.6;let ATL=null,ATP=null;
function layoutAtlas(){
  const it=KEYS.map(k=>{const g=geom(k),n=net(g,AB,k);return {k,w:n.W,h:n.H}});
  const area=it.reduce((s,a)=>s+(a.w+.6)*(a.h+.6),0);let Wt=Math.max(Math.sqrt(area)*1.12,...it.map(a=>a.w+1));
  const srt=[...it].sort((a,b)=>b.h-a.h);let x=0,y=0,rh=0;
  for(const a of srt){if(x+a.w>Wt){x=0;y+=rh+.6;rh=0}a.k.at={x,y};x+=a.w+.6;rh=Math.max(rh,a.h)}
  const Ht=y+rh;const T=ATL.width;ATP=Math.min(T/Wt,T/Ht);
}
function renderAtlas(){
  if(!ATL)return;const ctx=ATL.getContext('2d');ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=S.bg;ctx.fillRect(0,0,ATL.width,ATL.height);
  for(const k of KEYS){ctx.setTransform(ATP,0,0,ATP,k.at.x*ATP,k.at.y*ATP);renderNet(ctx,k,AB,false)}
  ctx.setTransform(1,0,0,1,0,0);
  if(T3.tex){T3.tex.needsUpdate=true;req()}
}
function buildMeshes(){
  const grp=T3.keys;
  while(grp.children.length){const m=grp.children.pop();m.geometry.dispose()}
  const T=ATL.width;
  for(const k of KEYS){
    const g=geom(k),n=net(g,AB,k),uf=uvFaces(n);
    const X=x=>x-KW/2,Z=y=>y-KH/2;
    const tp=[[g.tx,g.ty],[g.tx+g.tw,g.ty],[g.tx+g.tw,g.ty+g.th],[g.tx,g.ty+g.th]];
    const bp=[[g.bx,g.by],[g.bx+g.bw,g.by],[g.bx+g.bw,g.by+g.bh],[g.bx,g.by+g.bh]];
    const Tv=i=>[X(tp[i][0]),g.H,Z(tp[i][1])],Bv=i=>[X(bp[i][0]),0,Z(bp[i][1])];
    const map={back:[Tv(0),Tv(1),Bv(1),Bv(0)],front:[Tv(2),Tv(3),Bv(3),Bv(2)],left:[Tv(3),Tv(0),Bv(0),Bv(3)],right:[Tv(1),Tv(2),Bv(2),Bv(1)],top:[Tv(0),Tv(1),Tv(2),Tv(3)]};
    const C=[X(g.bx+g.bw/2),g.H/2,Z(g.by+g.bh/2)];
    const pos=[],uv=[];
    for(const f of ['back','front','left','right','top']){
      const P=map[f],Q=uf[f].map(([x,y])=>[(x+k.at.x)*ATP/T,1-(y+k.at.y)*ATP/T]);
      const a=P[0],b=P[1],c=P[2];const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
      const nn=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
      const fc=[(P[0][0]+P[2][0])/2-C[0],(P[0][1]+P[2][1])/2-C[1],(P[0][2]+P[2][2])/2-C[2]];
      const ord=nn[0]*fc[0]+nn[1]*fc[1]+nn[2]*fc[2]>=0?[0,1,2,0,2,3]:[0,2,1,0,3,2];
      ord.forEach(i=>{pos.push(...P[i]);uv.push(...Q[i])});
    }
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
    const m=new THREE.Mesh(geo,T3.mat);m.userData.k=k;k.mesh=m;grp.add(m);
  }
  markSel();
}
function markSel(){
  if(!T3.ok)return;if(T3.edge){T3.edge.parent&&T3.edge.parent.remove(T3.edge);T3.edge.geometry.dispose();T3.edge=null}
  if(sel&&sel.mesh){const e=new THREE.LineSegments(new THREE.EdgesGeometry(sel.mesh.geometry,30),new THREE.LineBasicMaterial({color:0x1f5fd1,depthTest:false}));e.renderOrder=5;sel.mesh.add(e);T3.edge=e}
  req();
}
const cam={th:0,ph:.95,r:600};
let need=false;function req(){if(!need&&T3.ok){need=true;requestAnimationFrame(()=>{need=false;T3.r.render(T3.scene,T3.cam)})}}
function applyCam(){const c=T3.cam;c.position.set(cam.r*Math.sin(cam.ph)*Math.sin(cam.th),cam.r*Math.cos(cam.ph),cam.r*Math.sin(cam.ph)*Math.cos(cam.th));c.lookAt(0,0,0);req()}
function fitR(ph){const c=T3.cam,hf=Math.atan(Math.tan(c.fov*Math.PI/360)*c.aspect),vf=c.fov*Math.PI/360;
  const halfDepth=(KH/2)*Math.cos(ph)+20*Math.sin(ph);return Math.max((KW*.56)/Math.tan(hf),(halfDepth*1.25+30)/Math.tan(vf))}
const VIEWS={angle:[0,.92],top:[0,.02],front:[0,1.35],side:[.75,1.15]};
function setView(v){const [th,ph]=VIEWS[v];cam.th=th;cam.ph=ph;cam.r=fitR(ph);applyCam();
  document.querySelectorAll('#views button').forEach(b=>b.classList.toggle('on',b.dataset.v===v))}
function init3D(){
  const st=$('stage');
  if(!window.THREE){$('smsg').textContent='3D 엔진을 불러오지 못했어요. 배치도와 전개도, 인쇄 파일은 그대로 쓸 수 있어요.';return}
  try{
    const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.outputEncoding=THREE.sRGBEncoding;r.setClearColor(0x000000,0);
    st.prepend(r.domElement);T3.r=r;
    const T=Math.min(4096,r.capabilities.maxTextureSize);ATL=document.createElement('canvas');ATL.width=ATL.height=T;
    const sc=new THREE.Scene();T3.scene=sc;
    sc.add(new THREE.HemisphereLight(0xffffff,0x9fb2cf,.62));
    const dl=new THREE.DirectionalLight(0xffffff,.5);dl.position.set(-160,420,320);sc.add(dl);
    const dl2=new THREE.DirectionalLight(0xffffff,.18);dl2.position.set(300,200,-200);sc.add(dl2);
    const tex=new THREE.CanvasTexture(ATL);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=r.capabilities.getMaxAnisotropy();T3.tex=tex;
    T3.mat=new THREE.MeshStandardMaterial({map:tex,roughness:.62,metalness:0});
    const plate=new THREE.Mesh(new THREE.BoxGeometry(KW+18,12,KH+18),new THREE.MeshStandardMaterial({color:S.cs,roughness:.75}));plate.position.y=-6.2;sc.add(plate);T3.plate=plate;
    T3.keys=new THREE.Group();sc.add(T3.keys);
    T3.cam=new THREE.PerspectiveCamera(32,1,5,6000);
    T3.ok=true;$('smsg').remove();
    const rs=()=>{const w=st.clientWidth,h=st.clientHeight;r.setSize(w,h,false);T3.cam.aspect=w/h;T3.cam.updateProjectionMatrix();req()};
    new ResizeObserver(rs).observe(st);rs();
    const pts=new Map();let down=null,pinch=0;
    const el=r.domElement;
    el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);down={x:e.clientX,y:e.clientY,moved:false};
      if(pts.size===2){const [a,b]=[...pts.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}});
    el.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId);
      if(pts.size===1){const dx=e.clientX-p[0],dy=e.clientY-p[1];cam.th-=dx*.006;cam.ph=Math.min(1.5,Math.max(.02,cam.ph-dy*.006));applyCam();
        if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>5)down.moved=true;
        document.querySelectorAll('#views button').forEach(b=>b.classList.remove('on'))}
      pts.set(e.pointerId,[e.clientX,e.clientY]);
      if(pts.size===2){const [a,b]=[...pts.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch){cam.r=Math.min(2500,Math.max(120,cam.r*pinch/d));applyCam()}pinch=d;if(down)down.moved=true}});
    const up=e=>{if(pts.size===1&&down&&!down.moved)pick(e);pts.delete(e.pointerId);if(pts.size<2)pinch=0;if(!pts.size)down=null};
    el.addEventListener('pointerup',up);el.addEventListener('pointercancel',e=>{pts.delete(e.pointerId);down=null});
    el.addEventListener('wheel',e=>{e.preventDefault();cam.r=Math.min(2500,Math.max(120,cam.r*Math.exp(e.deltaY*.0012)));applyCam()},{passive:false});
    const ray=new THREE.Raycaster();
    function pick(e){const b=el.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:-(e.clientY-b.top)/b.height*2+1},T3.cam);
      const h=ray.intersectObjects(T3.keys.children,false)[0];if(h)toggle(h.object.userData.k)}
  }catch(err){$('smsg').textContent='이 기기에서는 3D 미리보기를 켤 수 없어요. 배치도와 전개도, 인쇄 파일은 그대로 쓸 수 있어요.';T3.ok=false}
}

/* ---------- plan map ---------- */
const MAP=$('map');let mapS=1,mapPad=8;
function planLegends(c,k,g){legends(c,k,{Lx:g.tx,Ly:g.ty,tw:g.tw,th:g.th,sF:g.sf})}
/* c in px; s = px per mm; pad = case border in px; ui = on-screen guides */
function drawLayout(c,s,pad,ui,hi){
  const w=KW*s+2*pad,h=KH*s+2*pad;
  c.fillStyle=S.cs;c.beginPath();if(c.roundRect)c.roundRect(0,0,w,h,pad*.9);else c.rect(0,0,w,h);c.fill();
  c.save();c.translate(pad,pad);c.scale(s,s);
  const r=imgRect();
  if(ui&&r&&S.ghost){c.save();c.beginPath();c.rect(-pad/s,-pad/s,KW+2*pad/s,KH+2*pad/s);c.clip();c.globalAlpha=.3;c.drawImage(SRC.prev,r.x,r.y,r.w,r.h);c.restore()}
  for(const k of KEYS){const g=geom(k);c.save();c.beginPath();c.rect(g.bx,g.by,g.bw,g.bh);c.clip();c.fillStyle=bgOf(k);c.fill();drawPlan(c,k,g,hi);planLegends(c,k,g);c.restore()}
  for(const k of KEYS){const g=geom(k);
    if(ui){c.lineWidth=.35;c.strokeStyle='rgba(255,255,255,.7)';c.strokeRect(g.bx,g.by,g.bw,g.bh);
      c.strokeStyle='rgba(255,255,255,.22)';c.strokeRect(g.tx,g.ty,g.tw,g.th)}
    else{c.lineWidth=.25;c.strokeStyle='rgba(0,0,0,.28)';c.strokeRect(g.bx,g.by,g.bw,g.bh);
      c.strokeStyle='rgba(255,255,255,.10)';c.strokeRect(g.tx,g.ty,g.tw,g.th)}}
  if(ui&&gShow){for(const k of curG.keys){const g=geom(k);c.setLineDash([]);c.lineWidth=1.3;c.strokeStyle='rgba(255,255,255,.9)';c.strokeRect(g.bx+.9,g.by+.9,g.bw-1.8,g.bh-1.8);
    c.setLineDash([2.2,1.4]);c.lineWidth=.8;c.strokeStyle='#2f7ff0';c.strokeRect(g.bx+.9,g.by+.9,g.bw-1.8,g.bh-1.8)}
    c.setLineDash([])}
  if(ui&&sel){const g=geom(sel);c.lineWidth=2;c.strokeStyle='#ffffff';c.strokeRect(g.bx,g.by,g.bw,g.bh);c.lineWidth=1.1;c.strokeStyle='#1f5fd1';c.strokeRect(g.bx,g.by,g.bw,g.bh)}
  c.restore();
}
function drawMap(){
  const w=MAP.clientWidth||600,dpr=Math.min(devicePixelRatio,2);mapS=(w-2*mapPad)/KW;const h=Math.round(KH*mapS+2*mapPad);
  if(MAP.width!==Math.round(w*dpr)||MAP.height!==Math.round(h*dpr)){MAP.width=Math.round(w*dpr);MAP.height=Math.round(h*dpr);MAP.style.height=h+'px'}
  const c=MAP.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
  drawLayout(c,mapS,mapPad,true,false);
}
let md=null;
MAP.addEventListener('pointerdown',e=>{MAP.setPointerCapture(e.pointerId);md={x:e.clientX,y:e.clientY,ox:S.ox,oy:S.oy,mv:false};MAP.classList.add('drag')});
MAP.addEventListener('pointermove',e=>{if(!md)return;const dx=e.clientX-md.x,dy=e.clientY-md.y;if(Math.hypot(dx,dy)>4)md.mv=true;
  if(md.mv&&SRC){S.ox=md.ox+dx/mapS;S.oy=md.oy+dy/mapS;drawMap();sched()}});
MAP.addEventListener('pointerup',e=>{MAP.classList.remove('drag');if(md&&!md.mv){const b=MAP.getBoundingClientRect();
  const x=(e.clientX-b.left-mapPad)/mapS,y=(e.clientY-b.top-mapPad)/mapS;const k=KEYS.find(k=>{const g=geom(k);return x>=g.bx&&x<=g.bx+g.bw&&y>=g.by&&y<=g.by+g.bh});if(k)toggle(k)}md=null});
MAP.addEventListener('wheel',e=>{if(!SRC)return;e.preventDefault();S.zoom=Math.min(400,Math.max(30,Math.round(S.zoom*Math.exp(-e.deltaY*.001))));$('iZoom').value=S.zoom;$('vZoom').textContent=S.zoom+'%';drawMap();sched()},{passive:false});
new ResizeObserver(()=>drawMap()).observe(MAP);

/* ---------- selected key panel ---------- */
const NET=$('net');
const NETBG=()=>getComputedStyle(NET).backgroundColor||'#f3f8fe';
function drawNet(){
  const w=NET.clientWidth||320,dpr=Math.min(devicePixelRatio,2);
  if(!sel){const h=120;NET.width=Math.round(w*dpr);NET.height=Math.round(h*dpr);NET.style.height=h+'px';
    const c=NET.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle=NETBG();c.fillRect(0,0,w,h);
    c.fillStyle='#8a99b0';c.font=`14px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText('3D 미리보기나 배치도에서 키를 눌러 보세요',w/2,h/2);
    $('dims').textContent='';return}
  const bl=S.bleed,g=geom(sel),n=net(g,bl,sel);const sc=Math.min((w-24)/n.W,180/n.H);const h=Math.round(n.H*sc+24);
  NET.width=Math.round(w*dpr);NET.height=Math.round(h*dpr);NET.style.height=h+'px';
  const c=NET.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle=NETBG();c.fillRect(0,0,w,h);
  const ox=(w-n.W*sc)/2,oy=12;c.setTransform(dpr*sc,0,0,dpr*sc,dpr*ox,dpr*oy);
  renderNet(c,sel,bl,false);
  c.lineWidth=.22;
  if(bl>0){c.strokeStyle='#8a8a8a';c.setLineDash([.4,.5]);c.strokeRect(0,0,n.W,n.H);c.setLineDash([])}
  c.strokeStyle='#6fbf45';c.strokeRect(n.X0,n.Y0,n.X3-n.X0,n.Y3-n.Y0);c.strokeRect(n.Lx,n.Ly,n.tw,n.th);
  c.lineWidth=.16;c.strokeStyle='#ed2b29';c.strokeRect(n.Lx+SAFE,n.Ly+SAFE,n.tw-2*SAFE,n.th-2*SAFE);
  const f3=v=>v.toFixed(n.tpl?3:1);
  $('dims').textContent=`${uStr(sel)} · ${rowName(sel)} · 외곽 ${f3(n.X3-n.X0)}×${f3(n.Y3-n.Y0)}mm · 윗면 ${f3(n.tw)}×${f3(n.th)}mm · 안전영역 ${f3(n.tw-2*SAFE)}×${f3(n.th-2*SAFE)}mm${n.tpl?' · 몬스타기어 규격':''}`;
}
const keyCtl=['bKimg','bKclr','iKl','iKh'];
function select(k,jumpGroup){
  if(!k){sel=null;$('iSel').value='';$('iKl').value='';$('iKl').placeholder='키를 먼저 선택해 주세요';$('iKh').checked=false;$('kGrp').textContent='';
    keyCtl.forEach(id=>$(id).disabled=true);drawNet();drawMap();markSel();return}
  sel=k;keyCtl.forEach(id=>$(id).disabled=false);
  $('iSel').value=k.i;$('iKl').value=k.txt;$('iKl').placeholder=label({...k,txt:''})||'(없음)';$('iKh').checked=k.hide;
  $('kGrp').textContent=`그룹: ${k.g.name}`;if(jumpGroup){gShow=false;setGroup(k.g,true)}drawNet();drawMap();markSel()}
/* clicking the selected key again clears the selection */
function toggle(k){if(k===sel){gShow=false;select(null)}else select(k,true)}
$('iSel').innerHTML='<option value="">선택 안 함</option>'+KEYS.map(k=>`<option value="${k.i}">${k.i+1}. ${k.id}${k.ko?' ('+k.ko+')':''} · ${uStr(k)}</option>`).join('');
$('iSel').addEventListener('change',e=>select(e.target.value===''?null:KEYS[+e.target.value],true));
new ResizeObserver(()=>drawNet()).observe(NET);

/* ---------- group panel ---------- */
function chips(){$('gChips').innerHTML=GROUPS.map((g,i)=>`<button data-i="${i}" class="${g===curG?'on':''} ${custom(g)?'cu':''}">${g.name}</button>`).join('')}
function setGroup(g,quiet){curG=g;chips();
  $('gKeys').textContent=`${g.keys.length}키 · ${g.keys.map(label).filter(Boolean).slice(0,14).join(' ')}${g.keys.length>14?' …':''}`;
  $('gMode').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===g.mode));
  $('gImgRow').classList.toggle('off',g.mode!=='image');$('gColRow').classList.toggle('off',g.mode!=='color');
  $('gImgBtn').textContent=g.img?'다른 이미지로 바꾸기':'이미지 올리기';
  $('gCol').value=g.color;$('gLcOn').checked=!!g.lc;$('gLc').value=g.lc||'#222222';$('gLcRow').classList.toggle('off',!g.lc);$('gHide').checked=g.hide;
  if(!quiet)drawMap();
}
$('gChips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const g=GROUPS[+b.dataset.i];gShow=!(g===curG&&gShow);setGroup(g)});
$('gMode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;curG.mode=b.dataset.v;
  if(curG.mode==='image'&&!curG.img)$('gFile').click();setGroup(curG);sched()});
$('gImgBtn').addEventListener('click',()=>$('gFile').click());
$('gFile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  try{const im=await loadFile(f);curG.img={full:im,prev:prevOf(im,2048)};curG.mode='image';setGroup(curG);sched()}catch(err){toast('이미지를 열지 못했어요.')}});
$('gCol').addEventListener('input',e=>{curG.color=e.target.value;if(curG.mode!=='color'){curG.mode='color';setGroup(curG)}sched()});
$('gLcOn').addEventListener('change',e=>{curG.lc=e.target.checked?$('gLc').value:null;setGroup(curG);sched()});
$('gLc').addEventListener('input',e=>{curG.lc=e.target.value;chips();sched()});
$('gHide').addEventListener('change',e=>{curG.hide=e.target.checked;chips();sched()});
$('gReset').addEventListener('click',()=>{Object.assign(curG,{mode:'global',img:null,lc:null,hide:false});setGroup(curG);sched()});

/* ---------- scheduling ---------- */
let tm=0,relayout=false;
function sched(lay){if(lay)relayout=true;clearTimeout(tm);tm=setTimeout(run,90)}
function run(){
  groupBB();
  if(T3.ok){if(relayout||!KEYS[0].at){layoutAtlas();buildMeshes()}relayout=false;renderAtlas()}
  drawNet();drawMap();
}

/* ---------- controls ---------- */
function seg(id,key,lay){const el=$(id);el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S[key]=b.dataset.v;
  el.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));sched(lay)})}
seg('sFit','fit');seg('sMode','mode');seg('sLeg','leg');seg('sPos','pos');
$('sFit').addEventListener('click',()=>{S.ox=S.oy=0});
const bind=(id,key,fmt,ev='input')=>$(id).addEventListener(ev,e=>{const t=e.target;S[key]=t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value;if(fmt)fmt();sched()});
bind('iZoom','zoom',()=>$('vZoom').textContent=S.zoom+'%');
bind('iBg','bg');bind('iLs','ls',()=>$('vLs').textContent=S.ls.toFixed(1)+'mm');bind('iLc','lc');bind('iOl','ol');bind('iOc','oc');bind('iKo','ko',()=>sel&&select(sel));
$('iDpi').addEventListener('change',e=>S.dpi=+e.target.value);
$('iBl').addEventListener('input',e=>{S.bleed=+e.target.value;$('vBl').textContent=S.bleed.toFixed(1)+'mm';drawNet()});
$('iSheet').addEventListener('change',e=>S.sheet=e.target.value);
$('iTpl').addEventListener('change',e=>{S.tpl=e.target.value;$('iSheet').querySelector('[value=mg]').disabled=S.tpl!=='mg';if(S.tpl!=='mg'&&S.sheet==='mg'){S.sheet='kb';$('iSheet').value='kb'}sched(true)});
$('iLbl').addEventListener('change',e=>S.labels=e.target.checked);
$('bCenter').addEventListener('click',()=>{S.ox=S.oy=0;S.zoom=100;$('iZoom').value=100;$('vZoom').textContent='100%';sched()});
const dimIds=[['iSi','si'],['iSb','sb'],['iSf','sf'],['iGap','gap']];
function fillDims(){dimIds.forEach(([id,k])=>$(id).value=S[k]);S.h.forEach((v,i)=>$('iH'+i).value=v)}
$('iProf').addEventListener('change',e=>{S.prof=e.target.value;if(PRE[S.prof])Object.assign(S,JSON.parse(JSON.stringify(PRE[S.prof])));fillDims();sched(true)});
dimIds.forEach(([id,k])=>$(id).addEventListener('input',e=>{const v=parseFloat(e.target.value);if(!(v>=0&&v<6))return;S[k]=v;$('iProf').value='custom';sched(true)}));
[0,1,2,3].forEach(i=>$('iH'+i).addEventListener('input',e=>{const v=parseFloat(e.target.value);if(!(v>1&&v<25))return;S.h[i]=v;$('iProf').value='custom';sched(true)}));
fillDims();

async function setImage(file){
  try{const im=await loadFile(file);await im.decode?.();SRC={full:im,prev:prevOf(im,4096)};S.ox=S.oy=0;
    $('srcName').textContent=`${file.name} · ${dimsOf(im).join('×')}px`;
    const need=Math.ceil(KW/25.4*300);if(dimsOf(im)[0]<need*.6)toast(`이미지 가로가 ${dimsOf(im)[0]}px예요. 300DPI 인쇄에는 가로 ${need}px 이상이 좋아요.`);
    sched()}catch(e){toast('이미지를 열지 못했어요. PNG·JPG 파일인지 확인해 주세요.')}
}
const drop=$('drop');
drop.addEventListener('click',()=>$('fImg').click());
drop.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('fImg').click()}});
$('fImg').addEventListener('change',e=>{if(e.target.files[0])setImage(e.target.files[0]);e.target.value=''});
['dragenter','dragover'].forEach(t=>drop.addEventListener(t,e=>{e.preventDefault();drop.classList.add('ov')}));
['dragleave','drop'].forEach(t=>drop.addEventListener(t,e=>{e.preventDefault();drop.classList.remove('ov')}));
drop.addEventListener('drop',e=>{const f=e.dataTransfer.files[0];if(f)setImage(f)});

$('bKimg').addEventListener('click',()=>$('fKey').click());
$('fKey').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f||!sel)return;
  try{const im=await loadFile(f);sel.img={full:im,prev:prevOf(im,1024)};sched()}catch(err){toast('이미지를 열지 못했어요.')}});
$('bKclr').addEventListener('click',()=>{if(sel){sel.img=null;sched()}});
$('iKl').addEventListener('input',e=>{if(sel){sel.txt=e.target.value;sched()}});
$('iKh').addEventListener('change',e=>{if(sel){sel.hide=e.target.checked;sched()}});
document.querySelectorAll('#views button').forEach(b=>b.addEventListener('click',()=>T3.ok&&setView(b.dataset.v)));

/* ---------- export ---------- */
const dlP=(window.claude&&window.claude.use)?Promise.resolve(window.claude.use('downloads')).catch(()=>null):Promise.resolve(null);
async function saveFile(name,data){
  const dl=await Promise.race([dlP,new Promise(r=>setTimeout(()=>r(null),2500))]);
  if(dl){try{await dl.save({filename:name,data});toast(`${name} 저장했어요.`);return}
    catch(e){if(e&&e.code==='declined'){toast('저장을 취소했어요.');return}if(e&&e.code==='rate_limited'){toast('잠시 뒤에 다시 눌러 주세요.');return}}}
  try{const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);toast(`${name} 내려받기를 시작했어요.`)}
  catch(e){toast('이 화면에서는 파일 저장이 막혀 있어요. 페이지를 새 탭이나 컴퓨터에서 열어 주세요.')}
}
const SHEETS={a3:[420,297],a4:[297,210]};
const keyTag=k=>`${k.i+1} ${k.id} ${rowName(k)}-${uStr(k)}`;
function packPages(items,sheet){
  const M=10,HEAD=14,G=4,lab=S.labels?4:0;
  if(sheet==='mg'){
    if(S.tpl!=='mg')return packPages(items,'kb');
    return [{items:items.map(it=>{const T=MG[it.k.id];return {...it,x:T[0]-it.n.bl,y:T[1]-it.n.bl}}),w:MGPAGE[0],h:MGPAGE[1],
      rows:[[19.4,'R4'],[55.2,'R4'],[94.8,'R3'],[133,'R2'],[172.7,'R1'],[212.2,'R1']].map(([y,t])=>({t,x:22,y:y+13.5}))}];
  }
  if(sheet==='kb'){
    const LBL=18,one=items.filter(it=>it.k.w===1&&it.k.h===1);
    const Px=Math.max(...one.map(i=>i.n.W))+G,Py=Math.max(...one.map(i=>i.n.H))+lab+G;
    const pg={items:items.map(it=>{const k=it.k;
      return {...it,x:M+LBL+(k.x+k.w/2)*Px-it.n.W/2,y:M+HEAD+k.y*Py+(k.h*Py-G-lab-it.n.H)/2}}),
      w:Math.ceil(M*2+LBL+22.5*Px),h:Math.ceil(M*2+HEAD+6.5*Py),
      rows:[0,1.5,2.5,3.5,4.5,5.5].map((y,i)=>({t:['R4','R4','R3','R2','R1','R1'][i],x:M,y:M+HEAD+y*Py+(Py-G-lab)/2}))};
    return [pg];
  }
  const [pw,ph]=sheet==='fit'?[420,Infinity]:SHEETS[sheet];
  const pages=[];let pg={items:[]},x=M,y=M+HEAD,rh=0;pages.push(pg);
  for(const it of items){const w=it.n.W,h=it.n.H+lab;
    if(x+w>pw-M){x=M;y+=rh+G;rh=0}
    if(y+h>ph-M){pg={items:[]};pages.push(pg);x=M;y=M+HEAD;rh=0}
    pg.items.push({...it,x,y});x+=w+G;rh=Math.max(rh,h)}
  pages.forEach(p=>{p.w=pw;p.h=sheet==='fit'?Math.ceil(Math.max(...p.items.map(i=>i.y+i.n.H+lab))+M):ph});
  return pages;
}
const tick=()=>new Promise(r=>setTimeout(r,0));
let busy=false;
function showOv(t){$('ov').classList.add('on');$('ovB').style.width='0%';$('ovT').textContent=t}
function keyCanvas(cv,k,bl,s,leg,white){
  const g=geom(k),n=net(g,bl,k);cv.width=Math.ceil(n.W*s);cv.height=Math.ceil(n.H*s);const c=cv.getContext('2d');
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);if(white){c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height)}
  c.setTransform(cv.width/n.W,0,0,cv.height/n.H,0,0);renderNet(c,k,bl,true,leg);return {g,n};
}
async function exportFile(kind){
  if(busy)return;if(kind!=='svg'&&!window.jspdf){toast('PDF 엔진을 불러오지 못했어요. 새로고침 후 다시 시도해 주세요.');return}
  busy=true;showOv('인쇄 파일 만드는 중…');const bar=$('ovB');
  try{
    groupBB();
    const bl=S.bleed,s=S.dpi/25.4;
    const items=KEYS.map(k=>{const g=geom(k);return {k,g,n:net(g,bl,k)}});
    const pages=packPages(items,kind==='svg'&&S.sheet!=='kb'?'fit':S.sheet);
    const head=`108-key 5-side dye-sub keycap artwork | ${S.tpl==='mg'?'Monstargear template sizes':'profile '+S.prof} | side ${S.mode==='proj'?'projected':'undistorted'} | bleed ${bl}mm | ${S.dpi}dpi RGB | GREEN = outer print area + top face, RED = safe area (1.2mm)`;
    let done=0;const imgs=new Map();const cv=document.createElement('canvas');
    for(const it of items){keyCanvas(cv,it.k,bl,s,true,true);imgs.set(it.k.i,cv.toDataURL('image/jpeg',.93));
      done++;bar.style.width=(done/KEYS.length*85).toFixed(1)+'%';if(done%4===0)await tick()}
    $('ovT').textContent='파일로 묶는 중…';await tick();
    const name='keycap_108_5side';
    if(kind==='svg'){
      const p=pages[0],f=v=>+v.toFixed(3);
      let art='',out='',top='',safe='',lab='';
      for(const it of p.items){const {x,y,n,g,k}=it;
        art+=`<image id="key${k.i+1}_${k.id}" x="${f(x)}" y="${f(y)}" width="${f(n.W)}" height="${f(n.H)}" preserveAspectRatio="none" href="${imgs.get(k.i)}"/>`;
        out+=`<rect x="${f(x+n.X0)}" y="${f(y+n.Y0)}" width="${f(n.X3-n.X0)}" height="${f(n.Y3-n.Y0)}"/>`;
        top+=`<rect x="${f(x+n.Lx)}" y="${f(y+n.Ly)}" width="${f(n.tw)}" height="${f(n.th)}"/>`;
        safe+=`<rect x="${f(x+n.Lx+SAFE)}" y="${f(y+n.Ly+SAFE)}" width="${f(n.tw-2*SAFE)}" height="${f(n.th-2*SAFE)}"/>`;
        if(S.labels)lab+=`<text x="${f(x)}" y="${f(y+n.H+2.8)}">${keyTag(k)}</text>`}
      if(p.rows)lab+=p.rows.map(r=>`<text x="${r.x}" y="${f(r.y+3)}" font-size="8" font-weight="bold" fill="#111">${r.t}</text>`).join('');
      const svg=`<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${p.w}mm" height="${p.h}mm" viewBox="0 0 ${p.w} ${p.h}">`+
        `<g id="artwork">${art}</g><g id="outline" fill="none" stroke="#6fbf45" stroke-width="0.353">${out}</g><g id="top-face" fill="none" stroke="#6fbf45" stroke-width="0.353">${top}</g><g id="safe-area" fill="none" stroke="#ed2b29" stroke-width="0.176">${safe}</g>`+
        `<g id="labels" font-family="Arial" font-size="2.1" fill="#555">${lab}<text x="10" y="16" font-size="3">${head}</text></g></svg>`;
      bar.style.width='100%';await saveFile(name+'.svg',new Blob([svg],{type:'image/svg+xml'}));
    }else{
      const {jsPDF}=window.jspdf;let doc=null;
      pages.forEach((p,pi)=>{
        const o=p.w>p.h?'l':'p';
        if(!doc)doc=new jsPDF({unit:'mm',format:[p.w,p.h],orientation:o,compress:true});else doc.addPage([p.w,p.h],o);
        doc.setFontSize(8);doc.setTextColor(60);doc.text(head+(pages.length>1?` | page ${pi+1}/${pages.length}`:''),10,16);
        for(const {x,y,n,k} of p.items)doc.addImage(imgs.get(k.i),'JPEG',x,y,n.W,n.H,'k'+k.i,'NONE');
        doc.setLineWidth(.353);doc.setDrawColor(110,191,69);
        for(const {x,y,n} of p.items){doc.rect(x+n.X0,y+n.Y0,n.X3-n.X0,n.Y3-n.Y0,'S');doc.rect(x+n.Lx,y+n.Ly,n.tw,n.th,'S')}
        doc.setLineWidth(.176);doc.setDrawColor(237,43,41);
        for(const {x,y,n} of p.items)doc.rect(x+n.Lx+SAFE,y+n.Ly+SAFE,n.tw-2*SAFE,n.th-2*SAFE,'S');
        if(S.labels){doc.setFontSize(6);doc.setTextColor(90);for(const it of p.items)doc.text(keyTag(it.k),it.x,it.y+it.n.H+2.8)}
        if(p.rows){doc.setFontSize(20);doc.setTextColor(17);for(const r of p.rows)doc.text(r.t,r.x,r.y+3)}
      });
      doc.setProperties({title:'108-key 5-side keycap print template',creator:'Keycap 5-side designer'});
      bar.style.width='100%';await tick();
      const buf=doc.output('arraybuffer');
      await saveFile(name+(kind==='ai'?'.ai':'.pdf'),new Blob([buf],{type:'application/pdf'}));
    }
  }catch(e){console.error(e);toast('파일을 만들다 문제가 생겼어요. 해상도를 낮춰서 다시 시도해 주세요.')}
  $('ov').classList.remove('on');busy=false;
}
async function exportZip(){
  if(busy)return;if(!window.JSZip){toast('ZIP 엔진을 불러오지 못했어요. 새로고침 후 다시 시도해 주세요.');return}
  busy=true;showOv('키별 이미지 자르는 중…');const bar=$('ovB');
  try{
    groupBB();
    const bl=$('cBl').checked?S.bleed:0,leg=$('cLeg').checked,s=S.dpi/25.4,zip=new JSZip(),cv=document.createElement('canvas');
    const rowsCsv=['file,key,row,size,width_mm,height_mm,top_w_mm,top_h_mm,top_x_mm,top_y_mm,bleed_mm,width_px,height_px,dpi'];
    let done=0;
    for(const k of KEYS){
      const {g,n}=keyCanvas(cv,k,bl,s,leg,false);
      const blob=await new Promise(r=>cv.toBlob(r,'image/png'));
      const fn=`${rowName(k)}/${String(k.i+1).padStart(3,'0')}_${k.id}_${uStr(k).replace(/ /g,'')}.png`;
      zip.file(fn,blob);
      rowsCsv.push([fn,k.id,rowName(k),uStr(k).replace(/ /g,''),n.W.toFixed(3),n.H.toFixed(3),n.tw.toFixed(3),n.th.toFixed(3),n.Lx.toFixed(3),n.Ly.toFixed(3),bl,cv.width,cv.height,S.dpi].join(','));
      done++;bar.style.width=(done/KEYS.length*90).toFixed(1)+'%';if(done%4===0)await tick();
    }
    zip.file('sizes.csv',rowsCsv.join('\n'));
    zip.file('README.txt',[
      '108-key 5-side keycap - per-key crops',
      `Each PNG is one key's rectangular net at ${S.dpi} dpi (place it at width_mm x height_mm).`,
      `Bleed included: ${bl} mm on every side. Legends: ${leg?'included':'not included'}.`,
      'top_x_mm / top_y_mm = where the top face starts inside the PNG; top_w_mm x top_h_mm = top face size. Safe area for letters = top face inset 1.2 mm.',
      `Sizes: ${S.tpl==='mg'?'Monstargear 5-side template (outer box = print area)':'computed from the keycap profile'}.`,
      `Profile: ${S.prof}, side mode: ${S.mode==='proj'?'projected (continuous from top)':'undistorted'}.`,
      'Folders R4..R1 follow the row naming of the Monstargear template.'].join('\r\n'));
    $('ovT').textContent='ZIP으로 묶는 중…';
    const out=await zip.generateAsync({type:'blob',compression:'STORE'},m=>bar.style.width=(90+m.percent*.1).toFixed(1)+'%');
    await saveFile('keycap_108_crops.zip',out);
  }catch(e){console.error(e);toast('이미지를 자르다 문제가 생겼어요. 해상도를 낮춰서 다시 시도해 주세요.')}
  $('ov').classList.remove('on');busy=false;
}
[['bAi','ai'],['bAi2','ai'],['bPdf','pdf'],['bPdf2','pdf'],['bSvg','svg']].forEach(([id,k])=>$(id).addEventListener('click',()=>exportFile(k)));
$('bZip').addEventListener('click',exportZip);

/* ---------- barebone color & preview images ---------- */
$('iCs').addEventListener('input',e=>{S.cs=e.target.value;if(T3.plate){T3.plate.material.color.set(S.cs);req()}drawMap()});
function b64Blob(url){const [h,d]=url.split(',');const bin=atob(d),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type:h.slice(5,h.indexOf(';'))})}
async function shot3D(){
  if(!T3.ok){toast('3D 미리보기가 켜져 있지 않아요.');return}
  if(busy)return;busy=true;
  try{
    const r=T3.r,st=$('stage'),w=st.clientWidth,h=st.clientHeight,f=Math.max(1,Math.min(4,2800/w)),tr=$('iTr').checked;
    r.setPixelRatio(1);r.setSize(Math.round(w*f),Math.round(h*f),false);r.setClearColor(0xe3eefb,tr?0:1);
    r.render(T3.scene,T3.cam);const url=r.domElement.toDataURL('image/png');
    r.setClearColor(0x000000,0);r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(w,h,false);req();
    await saveFile('keycap_preview_3d.png',b64Blob(url));
  }catch(e){console.error(e);toast('이미지를 만들다 문제가 생겼어요.')}
  busy=false;
}
async function shotMap(){
  if(busy)return;busy=true;showOv('배치도 이미지 만드는 중…');
  try{
    await tick();groupBB();const s=10,pad=12*s,cv=document.createElement('canvas');
    cv.width=Math.round(KW*s+2*pad);cv.height=Math.round(KH*s+2*pad);
    const c=cv.getContext('2d');if(!$('iTr').checked){c.fillStyle='#ffffff';c.fillRect(0,0,cv.width,cv.height)}
    drawLayout(c,s,pad,false,true);$('ovB').style.width='80%';
    const blob=await new Promise(r=>cv.toBlob(r,'image/png'));$('ovB').style.width='100%';
    await saveFile('keycap_layout.png',blob);
  }catch(e){console.error(e);toast('이미지를 만들다 문제가 생겼어요.')}
  $('ov').classList.remove('on');busy=false;
}
$('bGhost').addEventListener('click',e=>{S.ghost=!S.ghost;const b=e.currentTarget;b.textContent=S.ghost?'빈 곳 이미지 끄기':'빈 곳 이미지 켜기';b.setAttribute('aria-pressed',S.ghost);drawMap()});
$('bShot').addEventListener('click',shot3D);$('bMapShot').addEventListener('click',shotMap);

/* ---------- start ---------- */
const smp=sample();SRC={full:smp,prev:smp};
init3D();setGroup(curG,true);
const start=()=>{groupBB();if(T3.ok){layoutAtlas();buildMeshes();setView('angle')}select(null);run()};
if(document.fonts)document.fonts.addEventListener('loadingdone',()=>sched());
(document.fonts&&document.fonts.load?Promise.race([document.fonts.load('700 40px Pretendard','ABCQ한영자ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹㅎㅗㅓㅏㅣㅋㅌㅊㅍㅠㅜㅡ←↑→↓−'),new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(start,start);
window.__kc={KEYS,S,GROUPS,MG,exportFile,exportZip,geom,net,sched};

}
