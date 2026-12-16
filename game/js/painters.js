// Big-shape diorama painters: every prop reads at thumbnail size and every
// lie-kind (flip, pattern, count, open, shadow, sign...) changes real area.
const PAL=['#e4572e','#f2a03d','#2a9d8f','#4361ee','#ef476f','#ffd166'];
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function circ(c,x,y,r){c.beginPath();c.arc(x,y,r,0,7)}
function tri(c,x1,y1,x2,y2,x3,y3){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineTo(x3,y3);c.closePath()}
export function backdrop(c,th,W,H){
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,th.sky[0]);g.addColorStop(.62,th.sky[1]);g.addColorStop(.63,th.ground);g.addColorStop(1,th.deep);
 c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='#fff3b0';circ(c,W-86,64,34);c.fill();
 c.fillStyle='rgba(255,255,255,.85)';
 for(const [x,y,s] of [[90,58,1],[300,40,.7],[470,76,.85]]){circ(c,x,y,20*s);c.fill();circ(c,x+24*s,y+4*s,15*s);c.fill();circ(c,x-24*s,y+5*s,14*s);c.fill();}
 c.fillStyle=th.far;
 c.beginPath();c.moveTo(0,300);
 for(let x=0;x<=W;x+=77)c.lineTo(x+38,300-46-((x*37)%53));
 c.lineTo(W,330);c.lineTo(0,330);c.closePath();c.fill();
 c.fillStyle='rgba(255,255,255,.20)';c.fillRect(0,326,W,5);
 for(const [ty,sh] of [[122,'rgba(0,0,0,.10)'],[256,'rgba(0,0,0,.16)'],[402,'rgba(0,0,0,.22)']]){
  c.fillStyle=sh;c.beginPath();c.moveTo(0,ty);
  for(let x=0;x<=W;x+=88)c.quadraticCurveTo(x+44,ty-13,x+88,ty);
  c.lineTo(W,ty+26);c.lineTo(0,ty+26);c.closePath();c.fill();
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;c.beginPath();c.moveTo(0,ty);
  for(let x=0;x<=W;x+=88)c.quadraticCurveTo(x+44,ty-13,x+88,ty);c.stroke();}
 c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=3;
 for(let i=0;i<7;i++){c.beginPath();c.moveTo(24+i*86,368+(i%3)*44);c.lineTo(76+i*86,368+(i%3)*44);c.stroke();}
}
function pattern(c,p,w,h){
 c.save();c.beginPath();c.rect(-w/2,-h,w,h);c.clip();
 if(p.pattern===1){c.fillStyle='rgba(255,255,255,.55)';for(let x=-w/2;x<w/2;x+=13)c.fillRect(x,-h,6,h);
  c.fillStyle='#ffffff';for(let y=-h+8;y<-4;y+=15)for(let x=-w/2+7;x<w/2;x+=15){circ(c,x,y,5.6);c.fill();}}
 c.restore();
}
function countMarks(c,p){
 c.fillStyle='#ffe45e';c.strokeStyle='#8a5a00';c.lineWidth=1.4;
 for(let i=0;i<p.count;i++){const x=-36+i*11,y=-80-((i%2)*10);circ(c,x,y,7);c.fill();c.stroke();}
}
const DRAW={
 house(c,p,col){c.fillStyle=col;rr(c,-26,-44,52,44,3);c.fill();pattern(c,p,52,44);
  c.fillStyle='#7c3f21';tri(c,-32,-42,32,-42,0,-72);c.fill();
  c.fillStyle='#5b2d16';c.fillRect(p.flip?12:-24,-72,13,28);
  c.fillStyle='#ff2e88';tri(c,p.flip?18:-18,-72,p.flip?44:-44,-64,p.flip?18:-18,-56);c.fill();
  c.fillStyle=p.open?'#ffe45e':'#3b2a20';rr(c,p.open?0:-11,-32,22,32,9);c.fill();
  c.fillStyle='#bfe6ff';c.fillRect(-21,-36,11,11);c.fillRect(11,-36,11,11);},
 tree(c,p,col){c.fillStyle='#6b4423';c.fillRect(-5,-34,10,34);
  c.fillStyle=col;circ(c,0,-58,27);c.fill();circ(c,-20,-42,19);c.fill();circ(c,20,-42,19);c.fill();pattern(c,p,58,72);
  c.fillStyle='#e63946';const n=p.count;for(let i=0;i<n;i++){circ(c,-20+(i*13)%42,-70+((i*17)%34),4.6);c.fill();}},
 lamp(c,p,col){c.fillStyle='#263238';c.fillRect(-3,-62,6,62);c.fillRect(p.flip?-3:-30,-68,33,7);
  c.fillStyle='#ffe45e';circ(c,p.flip?26:-26,-50,16);c.fill();c.strokeStyle='#263238';c.lineWidth=3;c.stroke();pattern(c,p,40,66);},
 boat(c,p,col){c.fillStyle=col;tri(c,-32,-8,32,-8,20,12);c.lineTo(-20,12);c.closePath();c.fill();pattern(c,p,64,24);
  c.fillStyle='#5b2d16';c.fillRect(-2,-58,5,50);
  c.fillStyle='#ffffff';tri(c,3,-58,3,-14,p.flip?-30:32,-14);c.fill();c.strokeStyle='#90a4ae';c.lineWidth=2;c.stroke();},
 tower(c,p,col){c.fillStyle=col;tri(c,-17,0,17,0,11,-76);c.lineTo(-11,-76);c.closePath();c.fill();pattern(c,p,34,76);
  c.fillStyle='#e63946';rr(c,-15,-90,30,16,3);c.fill();
  c.fillStyle=p.open?'#ffe45e':'#263238';rr(c,-9,-62,18,26,8);c.fill();},
 stall(c,p,col){c.fillStyle='#8a5a2b';rr(c,-28,-34,56,34,3);c.fill();
  c.fillStyle=col;tri(c,-34,-34,34,-34,24,-58);c.lineTo(-24,-58);c.closePath();c.fill();pattern(c,p,68,60);
  c.fillStyle=p.open?'#ffe45e':'#5b2d16';rr(c,-24,-30,48,p.open?29:10,3);c.fill();},
 balloon(c,p,col){c.fillStyle=col;circ(c,0,-58,27);c.fill();pattern(c,p,54,86);
  c.strokeStyle='#5b2d16';c.lineWidth=2.4;c.beginPath();c.moveTo(-14,-36);c.lineTo(-8,-14);c.moveTo(14,-36);c.lineTo(8,-14);c.stroke();
  c.fillStyle='#8a5a2b';rr(c,-11,-15,22,15,3);c.fill();
  c.fillStyle='#ff2e88';tri(c,0,-86,p.flip?-38:38,-74,0,-62);c.fill();},
 cloud(c,p,col){c.fillStyle='#ffffff';circ(c,0,-46,24);c.fill();circ(c,-24,-36,17);c.fill();circ(c,24,-36,17);c.fill();pattern(c,p,66,72);
  c.fillStyle=col;circ(c,p.flip?18:-18,-30,7);c.fill();},
 bird(c,p,col){c.fillStyle=col;c.beginPath();c.ellipse(0,-40,27,16,p.flip?.5:-.5,0,7);c.fill();pattern(c,p,56,58);
  circ(c,p.flip?-24:24,-54,12);c.fill();
  c.fillStyle='#f2a03d';tri(c,p.flip?-34:34,-56,p.flip?-48:48,-50,p.flip?-34:34,-45);c.fill();
  c.fillStyle='#fff';circ(c,p.flip?-27:27,-57,3.6);c.fill();},
 sign(c,p,col){c.fillStyle='#5b2d16';c.fillRect(-4,-52,8,52);
  c.fillStyle=col;rr(c,-34,-96,68,50,7);c.fill();pattern(c,p,60,92);
  c.fillStyle='#fff';c.font='900 42px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(String(p.num),0,-70);
  c.fillStyle='#ff2e88';tri(c,p.flip?-24:24,-56,p.flip?-56:56,-42,p.flip?-24:24,-28);c.fill();
  tri(c,0,-96,p.flip?-34:34,-86,0,-76);c.fill();},
 clock(c,p,col){c.fillStyle='#5b2d16';c.fillRect(-4,-40,8,40);
  c.fillStyle='#fff';circ(c,0,-66,27);c.fill();c.strokeStyle=col;c.lineWidth=7;c.stroke();
  c.strokeStyle='#263238';c.lineWidth=5;c.beginPath();c.moveTo(0,-66);c.lineTo(0,-84);
  const a=(p.num%12)/12*Math.PI*2;c.lineTo(Math.sin(a)*17,-66-Math.cos(a)*17);c.stroke();
  c.fillStyle=col;c.font='900 30px system-ui';c.textAlign='center';c.textBaseline='middle';
  c.fillText(String(p.num),0,-52);pattern(c,p,56,94);},
 umbrella(c,p,col){c.strokeStyle='#263238';c.lineWidth=5;c.beginPath();c.moveTo(0,-6);c.lineTo(0,-48);c.stroke();
  c.fillStyle=col;c.beginPath();c.arc(0,-46,p.open?40:15,Math.PI,0);c.closePath();c.fill();pattern(c,p,80,88);},
 cart(c,p,col){c.fillStyle=col;rr(c,-30,-42,60,30,5);c.fill();pattern(c,p,60,44);
  c.fillStyle='#263238';circ(c,-18,-6,10);c.fill();circ(c,19,-6,10);c.fill();
  c.fillStyle='#fff';circ(c,-18,-6,4);c.fill();circ(c,19,-6,4);c.fill();
  c.strokeStyle='#5b2d16';c.lineWidth=5;c.beginPath();c.moveTo(p.flip?-30:30,-36);c.lineTo(p.flip?-52:52,-60);c.stroke();
  c.fillStyle='#ff2e88';circ(c,p.flip?-52:52,-60,12);c.fill();
  if(p.open){c.fillStyle='#ffe45e';rr(c,-26,-68,52,24,6);c.fill();}},
 bridge(c,p,col){c.strokeStyle=col;c.lineWidth=13;c.beginPath();c.arc(0,6,40,Math.PI,0);c.stroke();
  c.strokeStyle='#5b2d16';c.lineWidth=5;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*17,-30+Math.abs(i)*7);c.lineTo(i*17,-4);c.stroke();}pattern(c,p,84,48);},
 ferris(c,p,col){c.strokeStyle=col;c.lineWidth=6;circ(c,0,-58,38);c.stroke();
  c.lineWidth=3.4;for(let i=0;i<6;i++){const a=i*Math.PI/3+(p.flip?1.05:0);c.beginPath();c.moveTo(0,-58);c.lineTo(Math.cos(a)*38,-58+Math.sin(a)*38);c.stroke();
   c.fillStyle=PAL[i%6];circ(c,Math.cos(a)*38,-58+Math.sin(a)*38,8);c.fill();}
  c.strokeStyle='#263238';c.lineWidth=5;c.beginPath();c.moveTo(0,-58);c.lineTo(-22,0);c.moveTo(0,-58);c.lineTo(22,0);c.stroke();},
};
export function drawProp(c,p){
 c.save();c.translate(p.x,p.y);c.scale(p.s,p.s);c.rotate(p.rot||0);
 c.fillStyle='rgba(0,0,0,.30)';c.beginPath();
 c.ellipse(p.shadow*16,4,Math.abs(p.shadow)*22+14,7,0,0,7);c.fill();
 (DRAW[p.type]||DRAW.house)(c,p,PAL[p.c%6]);
 if(p.count!==2&&p.type!=='tree')countMarks(c,p);
 c.restore();
}
