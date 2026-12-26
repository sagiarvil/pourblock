// All geometry is in millimetres. The SVG and the 1:1 DXF are built from the same entities.
function drawing(i,s){
 const p=P[i],w=p.sizes[s]*10,h=p.h*10,d=p.d*10,A=[],V=[[0,0,w,h],[w+620,0,d,h],[0,h+620,w,d]],top=h-900,B=h-100;
 let v=0;
 const L=(x,y,X,Y,k='OUTLINE')=>A.push([v,k,'L',x,y,X,Y]),C=(x,y,r,k='FITTING')=>A.push([v,k,'C',x,y,r]),T=(x,y,t,rot=0,sz=54)=>A.push([v,'DIM','T',x,y,t,rot,sz]),
 R=(x,y,W,H,k)=>{L(x,y,x+W,y,k);L(x+W,y,x+W,y+H,k);L(x+W,y+H,x,y+H,k);L(x,y+H,x,y,k)},
 path=(pts,k)=>{for(let n=2;n<pts.length;n+=2)L(...pts.slice(n-2,n+2),k)},
 bay=(x,y,W,H,n,handle=0)=>{R(x,y,W,H);for(let j=0;j<n;j++){let X=x+W*j/n;if(j)L(X,y,X,y+H,'JOINT');if(handle)R(X+(W/n-120)/2,y+40,120,10,'FITTING')}},
 ribs=(x,y,W,H,step=38)=>{R(x,y,W,H);let n=Math.round(W/step);for(let j=1;j<n;j++){let X=x+j*W/n;L(X,y,X,y+H,'DETAIL')}},
 led=(x,y,W)=>L(x,y,x+W,y,'LIGHT'),
 pl=(X=0,W=w,H=100)=>R(X+28,h-H,W-56,H,'JOINT'),
 glass=(x,y,W,H)=>{R(x,y,W,H);R(x+21,y+21,W-42,H-42,'JOINT');for(let j=0;j<2;j++)L(x+W*.34+j*32,y+H*.57,x+W*.61+j*32,y+H*.57-W*.27,'DETAIL')},
 cooler=x=>{glass(x,top+38,600,B-top-38);for(let n=1;n<4;n++)L(x+24,top+40+n*186,x+576,top+40+n*186,'HIDDEN');for(let j=0;j<4;j++)L(x+65,B+18+12*j,x+535,B+18+12*j,'DETAIL')},
 drawers=(x,y,W,H,n,grip=false)=>{R(x,y,W,H);for(let j=0;j<n;j++){let Y=y+j*H/n;if(j)R(x,Y,W,grip?5:18,'JOINT');if(grip)R(x+W/2-74,Y+42,148,9,'FITTING')}},
 shelf=(x,y,W)=>{R(x,y,W,36,'JOINT');led(x+25,y+45,W-50)},
 spots=(x,y,W,n)=>{for(let j=0;j<n;j++)R(x+(j+.5)*W/n-32,y,64,9,'LIGHT')},
 dim=(x,y,X,Y,o)=>{let vertical=x===X,a=vertical?o:0,b=vertical?0:o;
 for(let [u,t] of [[x,y],[X,Y]]){
 L(u,t,u+a*1.15,t+b*1.15,'GUIDE');L(u+a-18,t+b+18,u+a+18,t+b-18,'DIM')}
 L(x+a,y+b,X+a,Y+b,'DIM');T((x+X)/2+a-(vertical?43:0),(y+Y)/2+b-(vertical?0:43),String(Math.round(Math.abs(X-x)+Math.abs(Y-y))),vertical?-90:0,Math.min(57,Math.max(38,Math.abs(X-x+Y-y)/5)))};
 const X=Math.round(w*.41),clin=Math.round(w*.57),end=430,u=200,J=w-u*2,rx=w-600;
 switch(i){
 case 0:pl();path([0,B,0,118,X,118,X,0,w,0,w,710,w-115,710,w-115,B,0,B]);L(X,118,X,710);L(X,710,w-115,710);L(X+36,36,w-36,36,'JOINT');led(X+35,724,w-X-170);led(42,B+9,w-182);break;
 case 1:pl();R(0,0,clin,36);R(0,36,clin,B-36);R(clin,h-750,w-clin,36);ribs(clin,h-714,w-clin,614);led(40,B+10,w-80);dim(w,h-750,w,h,153);break;
 case 2:pl();R(0,0,w,36);bay(0,36,w,B-36,Math.ceil(w/1100));led(42,B+11,w-84);break;
 case 3:pl();R(0,0,w,36);ribs(0,36,w,B-36,40);break;
 case 4:R(0,0,w,h);path([36,h,36,36,w-36,36,w-36,h]);L(0,0,36,36,'JOINT');L(w,0,w-36,36,'JOINT');path([51,h,51,51,w-51,51,w-51,h],'LIGHT');R(62,62,w-124,h-62,'JOINT');break;
 case 5:pl();for(let x of [0,w-end]){ribs(x,148,end,B-148);R(x,112,end,36)}
 R(end,130,w-2*end,B-130);R(160,0,w-320,10);for(let x of [end+40,w/2,w-end-40])R(x-19,10,38,120,'FITTING');led(end,B+9,w-2*end);break;
 case 6:R(0,0,w,h);pl();R(0,0,350,top);R(19,18,312,top-36,'JOINT');for(let n=1;n<4;n++)R(19,top*n/4-4,312,8,'FITTING');
 bay(350,0,w-350,656,4);ribs(350,656,175,top-656,30);ribs(w-242,656,242,top-656,30);spots(525,658,w-767,3);R(350,top,w-350,38);bay(0,top+38,rx,B-top-38,4);cooler(rx);dim(0,0,350,0,-135);dim(rx,0,w,0,-135);break;
 case 7:for(let x of [0,w-u])ribs(x,0,u,h,30);
 bay(u,0,J,655,5);shelf(u,811,J);R(u,top,J,38);pl(u,J);bay(u,top+38,J-600,B-top-38,4,1);cooler(w-u-600);dim(w-u-600,0,w-u,0,-135);break;
 case 8:pl();bay(0,0,w,top-616,4);R(0,top-616,w,652);R(36,top-580,w-72,580,'JOINT');led(64,top-567,w-128);bay(0,top+36,w,B-top-36,4);break;
 case 9:{const q=w-404;pl();R(0,0,w,B);R(32,0,w-64,316);R(32,316,w-64,top-316);spots(35,318,q-35,2);R(q,316,w-q-32,top-316);for(let j=0;j<3;j++){let y=505+j*275;C(q+200,y,62);C(q+200,y,75,'DETAIL');R(q+34,y-65,53,130,'JOINT')}
 R(0,top,w,38);bay(0,top+38,w,B-top-38,2);C(w/2+45,top+108,12);for(let x of [w/4,w*.75])for(let j=0;j<6;j++)R(x-w*.125,B-260+j*32,w*.25,9,'FITTING');break}
 case 10:{let y=top-530;pl();for(let n=0;n<4;n++){glass(n*w/4,0,w/4,y);for(let k=1;k<3;k++)L(n*w/4+22,k*y/3,(n+1)*w/4-22,k*y/3,'HIDDEN')}
 R(0,y,w,530);led(34,y+11,w-68);R(0,top,w,36);R(0,top+36,w,24,'JOINT');R(0,top+60,w,B-top-60);drawers(w*.31,top+60,w*.38,B-top-60,3);dim(w,y,w,top,145);break}
 case 11:R(0,0,w,40);led(72,45,w-144);for(let x of [0,w-40])R(x,40,40,top-40);R(0,top,w,38);ribs(0,top+38,w,h-top-88);pl(0,w,50);dim(w,top,w,h,150);break;
 case 12:{R(0,0,w,h);pl();R(0,0,400,B);for(let j=1;j<4;j++)R(0,j*B/4-9,400,18,'JOINT');shelf(400,464,w-400);R(400,top,w-400,38);let g=(w-400)*.64;bay(400,top+38,g,B-top-38,2,1);drawers(400+g,top+38,w-g-400,B-top-38,3,true);dim(0,0,400,0,-135);break}
 case 13:R(0,0,w,500);led(30,15,w-60);R(0,500,w,38);bay(0,538,w,182,4);R(0,720,w,26,'JOINT');bay(0,746,w,h-866,6);for(let n=0;n<=3;n++)R(65+n*(w-166)/3,h-120,36,120,'FITTING');dim(w,0,w,500,145);break;
 case 14:pl();R(80,0,w-160,top);bay(100,16,w-200,top-16,5);R(0,top,w,38);ribs(0,top+38,110,B-top-38,28);ribs(w-110,top+38,110,B-top-38,28);bay(110,top+38,w-220,B-top-38,2,1);led(42,B+9,w-84);dim(0,0,0,top,-65);break;
 case 15:pl();R(360,0,w-440,108);bay(380,14,w-480,94,4);R(360,108,32,top-108);R(w-112,108,32,top-108);led(392,116,w-504);R(0,top,w,38);ribs(0,top+38,100,B-top-38,28);R(100,top+38,260,B-top-38);for(let k=0;k<3;k++){let bx=360+k*(w-460)/3,bw=(w-460)/3;R(bx,top+38,bw,B-top-38);ribs(bx+14,top+54,bw-28,B-top-70,30)}ribs(w-100,top+38,100,B-top-38,28);led(42,B+9,w-84);break;
 case 16:pl();R(0,0,w,top);R(36,36,w-72,top-36,'JOINT');led(50,44,w-100);R(0,top,w,38);ribs(0,top+38,80,B-top-38,28);R(80,top+38,w-160,150,'JOINT');drawers(80,top+188,w-380,132,3,true);bay(80,top+320,w-380,B-top-320,2,1);R(w-300,top+188,220,B-top-188);ribs(w-80,top+38,80,B-top-38,28);led(42,B+9,w-84);break;
 case 17:pl();L(40,0,w-40,0,'FITTING');for(let x of [40,w/2,w-52])R(x,0,12,45,'FITTING');R(0,45,w,45);led(40,98,w-80);R(0,90,36,top-90);R(w-36,90,36,top-90);R(0,top,w,38);ribs(0,top+38,100,B-top-38,28);drawers(100,top+38,w-200,144,4,true);bay(100,top+182,w-770,B-top-182,3,1);glass(w-670,top+182,450,B-top-182);R(w-220,top+182,120,B-top-182);ribs(w-100,top+38,100,B-top-38,28);led(42,B+9,w-84);break;
 case 18:{const v1=Math.round(w*.44),v2=Math.round(w*.64);pl();R(0,top,v2,38);bay(0,top+38,v1,B-top-38,2);glass(v1,60,v2-v1,top+290);for(let k=1;k<3;k++)L(v1+22,60+k*(top+290)/3,v2-22,60+k*(top+290)/3,'HIDDEN');led(v1+22,82,v2-v1-44);R(v1,top+350,v2-v1,B-top-350);R(v2+36,0,w-v2-36,42);R(v2+56,42,w-v2-76,top-42,'JOINT');led(v2+56,top-10,w-v2-76);R(v2,top,w-v2,38);ribs(v2,top+38,w-v2,B-top-38,32);led(42,B+9,w-84);break}
 case 19:{const p1=Math.round(w*.30),v1=Math.round(w*.46),v2=Math.round(w*.64);pl();R(0,0,p1,38);R(24,38,p1-48,top-38,'JOINT');R(0,top,w,38);ribs(0,top+38,w,B-top-38,34);R(220,top+110,w*.60,B-top-180,'JOINT');path([212,B-70,212,top+102,220+w*.60+8,top+102,220+w*.60+8,B-70],'LIGHT');glass(v1,top+20,v2-v1,280);led(v1+20,top+36,v2-v1-40);led(42,B+9,w-84);break}
 case 20:pl();R(0,top,w,38);ribs(0,top+38,240,B-top-38,26);ribs(w-240,top+38,240,B-top-38,26);bay(240,top+38,w-480,B-top-38,3);R(276,top+74,w-552,B-top-110,'JOINT');led(42,B+9,w-84);break;
 case 21:{const mods=Math.max(2,Math.round(w/1200));pl();R(0,0,w,36);ribs(0,36,160,B-36,28);ribs(w-160,36,160,B-36,28);bay(160,36,w-320,B-36,mods);for(let m=0;m<mods;m++){let mx=160+m*(w-320)/mods,mw=(w-320)/mods;R(mx+44,120,mw-88,B-220,'JOINT')}led(42,45,w-84);led(42,B+9,w-84);break}
 case 22:pl();R(0,0,w,36);ribs(0,36,Math.round(w*.34),B-36,34);R(Math.round(w*.34),36,Math.round(w*.66),B-36);R(Math.round(w*.34)+36,72,Math.round(w*.66)-72,B-108,'JOINT');led(Math.round(w*.34)+36,64,Math.round(w*.66)-72);led(42,B+9,w-84);break;
 case 23:pl();bay(0,0,w,top-590,4);R(0,top-590,w,628);R(36,top-554,w-72,554,'JOINT');led(64,top-540,w-128);bay(0,top+38,w-500,B-top-38,2);glass(w-500,top+38,500,B-top-38);led(42,B+9,w-84);break;
 case 24:pl();R(0,0,w,36);ribs(0,36,260,B-36,34);ribs(w-260,36,260,B-36,34);R(260,36,w-520,B-36);path([296,B,296,72,w-296,72,w-296,B],'LIGHT');R(308,84,w-616,B-84,'JOINT');led(42,B+9,w-84);break;
 case 25:R(0,0,w,h);pl();R(0,0,400,B);for(let n=1;n<5;n++)R(18,n*B/5-9,364,18,'JOINT');bay(400,0,w-400,640,4);shelf(400,820,w-400);R(400,top,w-400,38);bay(400,top+38,w-900,B-top-38,3,1);glass(w-500,top+38,500,B-top-38);led(42,B+9,w-84);break;
 case 26:{const q=w-420;pl();R(0,0,w,B);R(32,0,w-64,310);R(32,310,w-64,top-310);spots(35,314,q-35,2);R(q,310,w-q-32,top-310);for(let j=0;j<3;j++){let y=490+j*270;C(q+200,y,62);C(q+200,y,74,'DETAIL')}R(0,top,w,38);bay(0,top+38,w,B-top-38,2);led(42,B+9,w-84);break}
 case 27:pl();R(0,0,Math.round(w*.38),36);R(0,36,Math.round(w*.38),top-36,'JOINT');R(0,top,w,38);ribs(0,top+38,180,B-top-38,28);bay(180,top+38,w-960,B-top-38,3,1);glass(w-780,top+38,600,B-top-38);ribs(w-180,top+38,180,B-top-38,28);led(42,B+9,w-84);break;
 case 28:pl(0,w,80);R(0,0,w,38);ribs(0,38,140,h-118,28);ribs(w-140,38,140,h-118,28);bay(140,38,w-280,h-118,3,1);led(42,h-72,w-84);break;
 case 29:pl();R(0,0,w,h-100);ribs(0,0,220,B,30);ribs(w-220,0,220,B,30);R(220,36,w-440,B-36,'JOINT');led(236,52,w-472);L(220,Math.round(B*.52),w-220,Math.round(B*.52),'FITTING');led(42,B+9,w-84);break;
 case 30:R(0,0,w,h);pl();R(36,36,w-72,top-36,'JOINT');ribs(36,36,160,top-36,28);ribs(w-196,36,160,top-36,28);led(196,48,w-392);R(36,top,w-72,38);bay(36,top+38,w-572,B-top-38,3);glass(w-536,top+38,500,B-top-38);led(42,B+9,w-84);break;
 case 31:pl();R(0,0,w,36);ribs(0,36,220,B-36,30);ribs(w-220,36,220,B-36,30);R(220,36,w-440,B-36);L(220,310,w-220,310,'FITTING');led(230,322,w-460);led(42,B+9,w-84);break;
 case 32:{const q=w-420;pl();R(0,0,w,B);R(36,0,w-72,320);R(36,320,w-72,top-320);spots(42,326,q-42,2);R(q,320,w-q-36,top-320);for(let j=0;j<3;j++){let y=500+j*260;C(q+195,y,62);C(q+195,y,74,'DETAIL')}R(0,top,w,38);bay(0,top+38,w,B-top-38,2);led(42,B+9,w-84);break}
 case 33:{const q=w-460;pl();R(0,0,w,B);R(36,0,w-72,310);R(36,310,q-36,top-310,'JOINT');R(q,310,w-q-36,top-310);for(let j=0;j<4;j++){let y=460+j*210;C(q+210,y,54);C(q+210,y,66,'DETAIL')}R(0,top,w,38);bay(0,top+38,w,B-top-38,3);led(42,B+9,w-84);break}
 case 34:R(0,0,w,40);led(60,46,w-120);for(let x of [0,w-40])R(x,40,40,top-40);R(0,top,w,38);ribs(0,top+38,140,h-top-158,28);ribs(w-140,top+38,140,h-top-158,28);R(140,top+38,w-280,26,'JOINT');bay(140,top+64,w-280,h-top-184,6);for(let n=0;n<=3;n++)R(70+n*(w-176)/3,h-120,36,120,'FITTING');break;
 case 35:pl();R(0,0,w,38);ribs(0,38,200,B-38,30);ribs(w-200,38,200,B-38,30);R(200,38,w-400,B-38);R(236,74,w-472,B-110,'JOINT');led(236,280,w-472);led(42,B+9,w-84);break;
 }
 dim(0,h,w,h,152);dim(0,0,0,h,-148);
 v=1;
 if(i<6){
  if(i===5){R(0,130,d,B-130);R(d-340,0,340,10);R(d-186,10,36,120,'FITTING');R(0,112,d,36)}
  else if(i===4){R(0,0,d,h);L(0,36,d,36,'JOINT');L(d-60,36,d-60,h,'HIDDEN')}
  else if(i===2){R(0,0,d,36);bay(0,36,d,B-36,2);led(40,B+11,d-80)}
  else if(i===1){R(0,350,d,36);ribs(0,386,d,B-386);path([0,350,0,0,d,0,d,350],'HIDDEN')}
  else if(i===0){R(0,118,d-190,B-118);R(d-190,0,190,710);led(d-180,722,168)}
  else{R(0,0,d,36);R(0,36,d,B-36)}
  if(i!==4)R(40,B,d-(i===0?320:140),100,'JOINT');
  if(i!==2)R(0,h-750,d-190,30,'HIDDEN')
 }else if(i===11){R(0,0,d,40);R(0,40,40,top-40);R(d-40,40,40,top-40);R(0,top,d,38);ribs(0,top+38,d,h-top-88);R(22,h-50,d-44,50)}
 else if(i===13){R(0,0,24,500);R(0,500,d,38);R(0,538,d-18,h-658);R(d-18,538,18,h-658,'JOINT');for(let x of [62,d-98])R(x,h-120,36,120,'FITTING')}
 else if(i===14){R(0,0,220,top);R(0,top,d,38);ribs(0,top+38,d,B-top-38,28);R(24,B,d-48,100,'JOINT');led(40,B+9,d-80);R(30,top+60,d-60,B-top-80,'HIDDEN')}
 else if(i===15){R(0,0,240,108);R(0,108,32,top-108);led(20,116,200);R(0,top,d,38);ribs(0,top+38,d,B-top-38,28);R(24,B,d-48,100,'JOINT');led(40,B+9,d-80)}
 else if(i===16){R(0,0,d,top);L(36,36,d,36,'JOINT');R(0,top,d,38);ribs(0,top+38,d,B-top-38,28);R(24,B,d-48,100,'JOINT');led(40,B+9,d-80)}
 else if(i===17){R(0,0,d,45,'FITTING');R(0,45,d,top-45);R(0,top,d,38);ribs(0,top+38,d,B-top-38,28);R(24,B,d-48,100,'JOINT');led(40,B+9,d-80)}
 else if(i===18){R(d-320,0,320,42);R(d-300,42,280,top-42,'JOINT');R(0,top,d,38);R(0,top+38,d,B-top-38);R(40,B,d-80,100,'JOINT');led(40,B+9,d-80)}
 else if(i===19){R(d-320,0,320,38);R(d-300,38,280,top-38,'JOINT');R(0,top,d,38);R(0,top+38,d,B-top-38);bay(60,top+38,d-860,B-top-38,2);R(40,B,d-80,100,'JOINT');led(40,B+9,d-80)}
 else if(i>=20){
  if(h>=1800){ribs(0,0,d,h,34);L(0,top,d,top,'HIDDEN');R(24,B,d-48,100,'JOINT');led(40,B+9,d-80)}
  else if(i===34){R(0,0,d,40);R(0,40,40,top-40);R(d-40,40,40,top-40);R(0,top,d,38);ribs(0,top+38,d,h-top-158,28);for(let x of [62,d-98])R(x,h-120,36,120,'FITTING')}
  else{R(0,0,d,38);ribs(0,38,d,B-38,32);R(30,B,d-60,h-B,'JOINT');led(40,B+9,d-80)}
 }
 else if(i===9||i===7){ribs(0,0,d,h,34);L(0,top,d,top,'HIDDEN');L(0,i===9?316:655,d,i===9?316:655,'HIDDEN')}
 else{
 let cap=[0,0,0,0,0,0,656,655,top-616,316,top-530,0,0][i],U=i===8?300:i===10?310:360;
 if(i===12){R(0,0,d,B);R(0,464,240,36,'HIDDEN');L(0,top,d,top,'HIDDEN')}
 else{R(0,0,U,cap);R(U-18,0,18,cap,'JOINT');R(0,cap,18,top-cap);R(0,top,d,i===6?38:36);R(0,top+(i===6?38:36),d,B-top-(i===6?38:36));L(d-18,top+38,d-18,B,'JOINT')}
 R(12,B,d-72,100);if(i===8)dim(0,0,U,0,-140)
 }
 dim(0,h,d,h,152);dim(d,0,d,h,143);
 v=2;
 if(i===2||i===19){const rw=i===2?760:800;path([0,d,w,d,w,0,w-rw,0,w-rw,d-rw,0,d-rw,0,d]);if(i===2){path([0,d-300,w-300,d-300,w-300,0],'JOINT');L(w,d,w-300,d-300,'JOINT');L(w-rw,d-rw,w-300,d-300,'JOINT')}else{R(0,d-320,Math.round(w*.30),320,'JOINT');R(Math.round(w*.46),d-620,Math.round(w*.18),520,'JOINT');R(w-760,120,720,600,'HIDDEN');R(w-560,820,220,160,'FITTING')}}
 else{
 R(0,0,w,d);
 if(i<6){if(i===0)R(X,d-190,w-X,190);if(i===1)L(clin,0,clin,d);
 if(i===3)path([174,0,174,d-267,w-174,d-267,w-174,0],'JOINT');
 else if(i===4)path([36,d,36,d-60,w-36,d-60,w-36,d],'HIDDEN');
 else if(i===5){R(160,d-340,w-320,340);for(let x of [end+40,w/2,w-end-40])C(x,d-168,19);for(let x of [end,w-end])L(x,0,x,d-340,'JOINT')}
 else L(0,d-282,w,d-282,'JOINT');
 }else if(i===11){R(40,40,w-80,d-80,'JOINT');for(let x of [0,w-40])for(let y of [0,d-40])R(x,y,40,40,'FITTING')}
 else if(i===13){R(0,0,w,24);for(let n=1;n<4;n++)L(n*w/4,d-120,n*w/4,d,'HIDDEN')}
 else if(i===12){L(400,0,400,d);R(400,0,w-400,240,'HIDDEN')}
 else if(i===9){L(w-404,0,w-404,d,'HIDDEN');C(w-510,d-116,68,'HIDDEN')}
 else if(i===14){R(80,0,w-160,220,'JOINT');R(Math.round(w*.26),310,190,140,'FITTING');R(Math.round(w*.56),310,190,140,'FITTING');L(110,220,110,d,'DETAIL');L(w-110,220,w-110,d,'DETAIL')}
 else if(i===15){R(360,0,w-440,240,'JOINT');R(80,150,230,330,'FITTING');const bw=(w-440)/3;C(360+bw*.5,410,76);R(360+bw*1.5-85,345,170,130);C(360+bw*2.5,410,76)}
 else if(i===16){path([0,d,0,0,w,0,w,d],'JOINT');R(36,36,w-72,d-36,'DETAIL');C(240,180,30);L(w-300,0,w-300,d,'HIDDEN')}
 else if(i===17){R(0,0,w,260,'JOINT');R(w-670,0,450,d,'HIDDEN');L(w-220,0,w-220,d,'HIDDEN')}
 else if(i===18){const v1=Math.round(w*.44),v2=Math.round(w*.64);R(120,180,260,160,'FITTING');R(100,20,600,d-120,'HIDDEN');R(v1,80,v2-v1,d-160,'JOINT');R(v2+36,d-320,w-v2-36,320,'JOINT');C(Math.round(w*.80),300,28)}
 else if(i>=20){L(0,d-260,w,d-260,'JOINT');R(36,36,w-72,d-72,'DETAIL')}
 else{let b=i===7?u:0,a=i===6?350:b;bay(a,0,w-b-a,i===8?300:i===10?310:360,i===7?5:4);
 if(i===6||i===7)L(w-b-600,365,w-b-600,d,'HIDDEN');if(i===8)C(w-156,d-109,68);if(i===6)R(0,0,350,d);if(i===7){R(0,0,u,d);R(w-u,0,u,d)}}
 }
 dim(0,d,w,d,146);dim(w,0,w,d,148);
 return {A,V,w,h,d};
}

const pens={OUTLINE:['#191e22',5.8,7],JOINT:['#414842',3.7,7],DETAIL:['#7a7c77',2.4,8],FITTING:['#454d50',4,7],HIDDEN:['#808987',3,8],GUIDE:['#acaaa3',2,9],DIM:['#7a5031',3.5,32],LIGHT:['#b5782f',5,34]};
function projection(i,s,v){
 let {A,V}=drawing(i,s),[X,Y,w,h]=V[v],pad=258,shapes='';
 for(let [n,k,t,x,y,u,r,f] of A){
 if(v!==n)continue;
 let [color,sw]=pens[k],attr='stroke="'+color+'" stroke-width="'+sw+'"'+(k==='HIDDEN'?' stroke-dasharray="22 16"':'');
 if(t==='T')shapes+=`<text transform="translate(${x} ${y}) rotate(${r})" fill="${color}" font-size="${f*1.22}" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif">${u}</text>`;
 else if(t==='C')shapes+=`<circle cx="${x}" cy="${y}" r="${u}" ${attr}/>`;
 else shapes+=`<path d="M${x} ${y}L${u} ${r}" ${attr}/>`;
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${P[i].sku} · ${viewname(v)} · ${w} × ${h} mm" viewBox="-${pad} -${pad} ${w+pad*2} ${h+pad*2}" stroke-linecap="square" fill="none">${shapes}</svg>`
}
function dxf(i,s){
 const {A,V,h,w,d}=drawing(i,s);let a=[],put=(...v)=>a.push(...v),num=v=>Math.round(v*1000)/1000;
 put(0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1015',9,'$INSUNITS',70,4,9,'$MEASUREMENT',70,1,9,'$EXTMIN',10,-320,20,-d-940,30,0,9,'$EXTMAX',10,w+940+d,20,h+370,30,0,0,'ENDSEC');
 put(0,'SECTION',2,'TABLES',0,'TABLE',2,'LTYPE',5,'C1F',100,'AcDbSymbolTable',70,2);
 for(let name of ['CONTINUOUS','DASHED']){
 put(0,'LTYPE',2,name,70,0,3,name,72,65,73,name==='CONTINUOUS'?0:2,40,name==='CONTINUOUS'?0:38);
 if(name==='DASHED')put(49,22,74,0,49,-16,74,0)}
 put(0,'ENDTAB',0,'TABLE',2,'LAYER',5,'C20',100,'AcDbSymbolTable',70,Object.keys(pens).length+1);
 for(let [k,pen] of Object.entries({...pens,'0':['',0,7]}))put(0,'LAYER',2,k,70,0,62,pen[2],6,k==='HIDDEN'?'DASHED':'CONTINUOUS');
 put(0,'ENDTAB',0,'ENDSEC',0,'SECTION',2,'ENTITIES');
 let id=400;
 for(let [v,k,t,x,y,u,r,f] of A.concat([[0,'DIM','T',w/2,-272,'01   FRONT',0,57],[1,'DIM','T',d/2,-272,'02   SIDE',0,57],[2,'DIM','T',w/2,-272,'03   PLAN',0,57],[2,'DIM','T',w/2,d+294,P[i].sku+'   /   '+w+' x '+d+' x '+h+' mm   /   1:1   /   PRELIMINARY',0,36]])){
 let [X,Y]=V[v],px=n=>num(n+X),py=n=>num(h-Y-n);
 put(0,({L:'LINE',C:'CIRCLE',T:'TEXT'})[t],5,(id++).toString(16).toUpperCase(),100,'AcDbEntity',8,k,100,({L:'AcDbLine',C:'AcDbCircle',T:'AcDbText'})[t],10,px(x),20,py(y),30,0);
 if(t==='L')put(11,px(u),21,py(r),31,0);
 if(t==='C')put(40,num(u));
 if(t==='T')put(40,f,1,u,50,-r,72,1,11,px(x),21,py(y),31,0,100,'AcDbText',73,2);
 }
 put(0,'ENDSEC',0,'EOF');return a.join('\r\n')+'\r\n'
}
