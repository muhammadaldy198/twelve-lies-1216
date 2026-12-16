import {SCENES,TOTAL_DIFFS,sideProps} from './scenes.js';
import {backdrop,drawProp} from './painters.js';
const cv=document.getElementById('game'),ctx=cv.getContext('2d');
const PW=616,PH=520,PX=[16,648],PY=118;
const q=new URLSearchParams(location.search);
const MODES=['tour','rush','blink'];
const S={scene:Math.min(11,Math.max(0,+q.get('scene')||0)),mode:MODES.includes(q.get('mode'))?q.get('mode'):'tour',
 found:new Set(),score:+q.get('score')||0,streak:+q.get('streak')||0,time:+q.get('time')||180,
 msg:'Click a lie on either postcard. Hold SPACE to blink-compare.',shake:0,hint:-1,cursor:{x:PW/2,y:PH/2},blink:false,done:new Set()};
const scene=()=>SCENES[S.scene];
{const n=Math.min(scene().diffs.length-3,Math.max(0,+q.get('found')||0));
 for(let i=0;i<n;i++)S.found.add(scene().diffs[i].id);}
let AC=null;function beep(f,d=.09,type='sine'){try{AC=AC||new(window.AudioContext||webkitAudioContext)();
 const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;
 g.gain.setValueAtTime(.12,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);
 o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d);}catch(e){}}
export function renderPanel(c,sc,side,onlyDiff=null){
 c.save();c.beginPath();c.rect(0,0,PW,PH);c.clip();
 backdrop(c,sc.theme,PW,PH);
 for(const p of sideProps(sc,side,onlyDiff))drawProp(c,p);
 c.restore();
}
function marker(c,x,y,big){
 c.strokeStyle='#ff2e88';c.lineWidth=big?7:5;c.beginPath();c.arc(x,y,big?40:34,0,7);c.stroke();
 c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(x,y,big?40:34,0,7);c.stroke();
 c.strokeStyle='#00c853';c.lineWidth=7;c.lineCap='round';c.beginPath();
 c.moveTo(x-13,y+1);c.lineTo(x-3,y+12);c.lineTo(x+16,y-14);c.stroke();
}
function draw(){
 const sc=scene(),left=scene().diffs.length-S.found.size;
 ctx.fillStyle='#191233';ctx.fillRect(0,0,1280,800);
 ctx.fillStyle='#fff';ctx.textAlign='left';ctx.textBaseline='middle';
 ctx.font='900 46px system-ui';ctx.fillText('TWELVE LIES',22,42);
 ctx.font='700 21px system-ui';ctx.fillStyle='#ffd166';
 ctx.fillText(`One postcard. ${TOTAL_DIFFS} lies in 12 places. Every lie is a different kind.`,24,82);
 // giant remaining counter, readable at 320px
 ctx.fillStyle='#ff2e88';ctx.beginPath();ctx.roundRect(1010,10,248,88,20);ctx.fill();
 ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='900 58px system-ui';
 ctx.fillText(`${left} LEFT`,1134,56);
 const blinkSide=S.blink||S.mode==='blink'&&Math.floor(performance.now()/700)%2===0;
 PX.forEach((px,pi)=>{
  ctx.save();ctx.translate(px+(S.shake?Math.sin(performance.now()/18)*5:0),PY);
  renderPanel(ctx,sc,pi===0?'left':(blinkSide?'left':'right'));
  ctx.strokeStyle=pi?'#ffd166':'#7ee8fa';ctx.lineWidth=5;ctx.strokeRect(0,0,PW,PH);
  ctx.fillStyle=pi?'#ffd166':'#7ee8fa';ctx.beginPath();ctx.roundRect(10,10,pi?196:150,40,12);ctx.fill();
  ctx.fillStyle='#191233';ctx.font='900 24px system-ui';ctx.textAlign='center';
  ctx.fillText(pi?'THE LIE →':'← THE TRUTH',pi?108:85,31);
  for(const d of sc.diffs)if(S.found.has(d.id)){marker(ctx,d.x,d.y,false);if(d.x2)marker(ctx,d.x2,d.y2,false);}
  if(S.hint>=0){const d=sc.diffs[S.hint];ctx.strokeStyle='#ffe45e';ctx.lineWidth=6;
   ctx.setLineDash([10,8]);ctx.beginPath();ctx.arc(d.x,d.y,52+Math.sin(performance.now()/160)*6,0,7);ctx.stroke();ctx.setLineDash([]);}
  if(pi===0){ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();
   ctx.arc(S.cursor.x,S.cursor.y,20,0,7);ctx.moveTo(S.cursor.x-28,S.cursor.y);ctx.lineTo(S.cursor.x+28,S.cursor.y);
   ctx.moveTo(S.cursor.x,S.cursor.y-28);ctx.lineTo(S.cursor.x,S.cursor.y+28);ctx.stroke();}
  ctx.restore();
 });
 // bottom: scene strip, modes, stats
 ctx.textAlign='left';ctx.fillStyle='#fff';ctx.font='900 25px system-ui';
 ctx.fillText(`${S.scene+1}/12  ${sc.theme.name}`,22,672);
 ctx.font='700 20px system-ui';ctx.fillStyle='#cfc7ff';ctx.fillText(S.msg,22,706);
 for(let i=0;i<12;i++){ctx.fillStyle=S.done.has(i)?'#00c853':i===S.scene?'#ff2e88':'#3d348b';
  ctx.beginPath();ctx.roundRect(22+i*52,730,44,44,10);ctx.fill();
  ctx.fillStyle='#fff';ctx.font='900 19px system-ui';ctx.textAlign='center';ctx.fillText(String(i+1),44+i*52,753);}
 const labels={tour:'GRAND TOUR',rush:'RUSH 90s',blink:'BLINK'};
 MODES.forEach((m,i)=>{ctx.fillStyle=S.mode===m?'#ffd166':'#3d348b';
  ctx.beginPath();ctx.roundRect(700+i*150,724,140,50,14);ctx.fill();
  ctx.fillStyle=S.mode===m?'#191233':'#fff';ctx.font='900 19px system-ui';ctx.textAlign='center';
  ctx.fillText(labels[m],770+i*150,750);});
 ctx.fillStyle='#fff';ctx.font='900 24px system-ui';ctx.textAlign='right';
 ctx.fillText(`★ ${S.score}   🔥 ${S.streak}   ⏱ ${Math.max(0,Math.ceil(S.time))}`,1258,676);
 ctx.font='600 16px system-ui';ctx.fillStyle='#9d94d8';
 ctx.fillText('SPACE blink · H hint · arrows+ENTER · N next · M mode',1258,706);
}
function guess(x,y){
 const sc=scene();
 for(const d of sc.diffs){
  if(S.found.has(d.id))continue;
  if(Math.hypot(x-d.x,y-d.y)<=d.r+16||(d.x2&&Math.hypot(x-d.x2,y-d.y2)<=d.r+16)){
   S.found.add(d.id);S.streak++;S.score+=100+S.streak*25;S.hint=-1;beep(660+S.streak*40);
   const left=sc.diffs.length-S.found.size;
   S.msg=left?`Caught a ${d.kind} lie! ${left} still hiding.`:`Postcard clean! Press N for the next place.`;
   if(!left){S.done.add(S.scene);S.score+=500;beep(880,.2);setTimeout(()=>beep(1174,.25),140);}
   return;
  }}
 S.streak=0;S.score=Math.max(0,S.score-50);S.time-=5;S.shake=1;beep(160,.16,'square');
 S.msg='No lie there. −50, −5s. Compare shapes, counts, shadows, signs…';
 setTimeout(()=>S.shake=0,320);
}
cv.addEventListener('pointerdown',e=>{
 const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*1280/r.width,y=(e.clientY-r.top)*800/r.height;
 if(y>724&&y<774){for(let i=0;i<12;i++)if(x>22+i*52&&x<66+i*52){go(i);return;}
  MODES.forEach((m,i)=>{if(x>700+i*150&&x<840+i*150)setMode(m);});return;}
 PX.forEach(px=>{if(x>=px&&x<px+PW&&y>=PY&&y<PY+PH)guess(x-px,y-PY);});
});
function go(i){S.scene=i;S.found=new Set();S.hint=-1;S.time=S.mode==='rush'?90:180;
 S.msg=`${scene().theme.name}: ${scene().diffs.length} lies, no two alike.`;}
function setMode(m){S.mode=m;S.time=m==='rush'?90:180;S.msg=m==='blink'?'The right postcard flickers. Catch what moves.':m==='rush'?'90 seconds. Wrong clicks cost 5.':'Take your time. Find every kind of lie.';}
addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(k===' '){S.blink=true;e.preventDefault();}
 else if(k==='h'){const open=scene().diffs.filter(d=>!S.found.has(d.id));
  if(open.length){S.hint=open[0].id;S.score=Math.max(0,S.score-75);S.msg=`Hint: a ${open[0].kind} lie is circled. −75`;}}
 else if(k==='n')go((S.scene+1)%12);
 else if(k==='m')setMode(MODES[(MODES.indexOf(S.mode)+1)%3]);
 else if(k==='enter')guess(S.cursor.x,S.cursor.y);
 else if(k.startsWith('arrow')){const s=22;
  if(k==='arrowleft')S.cursor.x=Math.max(0,S.cursor.x-s);
  if(k==='arrowright')S.cursor.x=Math.min(PW,S.cursor.x+s);
  if(k==='arrowup')S.cursor.y=Math.max(0,S.cursor.y-s);
  if(k==='arrowdown')S.cursor.y=Math.min(PH,S.cursor.y+s);e.preventDefault();}
});
addEventListener('keyup',e=>{if(e.key===' ')S.blink=false;});
let last=performance.now();
(function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 if(S.found.size<scene().diffs.length)S.time-=dt;
 if(S.time<=0&&S.found.size<scene().diffs.length){S.msg='Time! Press N, or keep hunting for pride.';S.time=0;}
 draw();requestAnimationFrame(loop);})(last);
// Measured pixel proof: render truth vs truth+one lie, count changed pixels.
window.__proof=function(){
 const a=document.createElement('canvas'),b=document.createElement('canvas');
 a.width=b.width=PW;a.height=b.height=PH;
 const ca=a.getContext('2d',{willReadFrequently:true}),cb=b.getContext('2d',{willReadFrequently:true});
 const rows=[];
 for(const sc of SCENES){
  renderPanel(ca,sc,'left');
  const base=ca.getImageData(0,0,PW,PH).data;
  for(const d of sc.diffs){
   cb.clearRect(0,0,PW,PH);renderPanel(cb,sc,'right',d.id);
   const img=cb.getImageData(0,0,PW,PH).data;let changed=0;
   for(let i=0;i<base.length;i+=4)
    if(Math.abs(base[i]-img[i])+Math.abs(base[i+1]-img[i+1])+Math.abs(base[i+2]-img[i+2])>36)changed++;
   rows.push({scene:sc.index,diff:d.id,kind:d.kind,changed});
  }}
 const kinds={};for(const r of rows)kinds[r.kind]=(kinds[r.kind]||0)+1;
 return {scenes:SCENES.length,totalDiffs:TOTAL_DIFFS,kinds,
  min:Math.min(...rows.map(r=>r.changed)),
  weakest:rows.sort((x,y)=>x.changed-y.changed).slice(0,8),
  under200:rows.filter(r=>r.changed<200).length};
};
window.__state=()=>({scene:S.scene,found:S.found.size,total:scene().diffs.length,mode:S.mode});
