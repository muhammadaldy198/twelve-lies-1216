// Twelve postcard dioramas. One rule: the right postcard tells twelve-plus
// lies about the left one, and every lie is a different KIND of lie.
export const THEMES=[
 {name:'Harbor Dawn',sky:['#ffe3b3','#ffb37a'],far:'#c96f4a',ground:'#2e7d8c',deep:'#1d5566',pool:['boat','house','lamp','bird','sign','cloud','tower','cart','umbrella']},
 {name:'Lantern Market',sky:['#2b2350','#57407e'],far:'#3a2d63',ground:'#241c40',deep:'#171130',pool:['stall','lamp','house','sign','cart','balloon','clock','umbrella','bird']},
 {name:'Station Noon',sky:['#bfe6ff','#eaf7ff'],far:'#8fb6c9',ground:'#7a8b6f',deep:'#55654c',pool:['house','clock','sign','cart','tree','lamp','bird','cloud','tower']},
 {name:'Orchard Hill',sky:['#c9f2c0','#f4ffd8'],far:'#7cb56b',ground:'#4e8f4a',deep:'#356b33',pool:['tree','house','cart','bird','sign','umbrella','cloud','balloon','lamp']},
 {name:'Lighthouse Coast',sky:['#ffd9c2','#fff0dd'],far:'#7d9bb3',ground:'#2f6f8f',deep:'#1e4d66',pool:['tower','boat','house','bird','cloud','sign','lamp','umbrella','cart']},
 {name:'County Fair',sky:['#ffe9f4','#fff7e0'],far:'#d98cb3',ground:'#8a6bb8',deep:'#5f4585',pool:['ferris','stall','balloon','sign','cart','lamp','clock','umbrella','bird']},
 {name:'Snow Village',sky:['#dbeafe','#ffffff'],far:'#a8c4e0',ground:'#eef4fb',deep:'#c3d5ea',pool:['house','tree','lamp','sign','cart','clock','bird','cloud','tower']},
 {name:'Desert Oasis',sky:['#ffe8b0','#fff6da'],far:'#e0aa5e',ground:'#d99a4e',deep:'#b57a35',pool:['tree','house','sign','cart','bird','cloud','umbrella','tower','lamp']},
 {name:'Jungle River',sky:['#c8f7dc','#eafff2'],far:'#3f9e6e',ground:'#1f7a6d',deep:'#14544c',pool:['tree','boat','bird','house','sign','cloud','umbrella','cart','lamp']},
 {name:'Mountain Lake',sky:['#cfe4ff','#f2f8ff'],far:'#6f87a8',ground:'#3a7ca5',deep:'#26536e',pool:['house','tree','boat','tower','bird','sign','cloud','lamp','cart']},
 {name:'Night Pier',sky:['#141a3d','#2c3a6e'],far:'#232c55',ground:'#16264a',deep:'#0d1834',pool:['lamp','boat','stall','sign','clock','bird','house','cart','balloon']},
 {name:'Grand Finale',sky:['#3d1d5e','#8e3a7d'],far:'#5e2a72',ground:'#2a1a4a',deep:'#1a1032',pool:['ferris','tower','balloon','stall','clock','sign','boat','lamp','bird']},
];
export const KINDS=['vanish','move','scale','flip','pattern','count','open','shadow','sign','swap','appear','rotate','vanish','move','pattern','count','open','flip','scale'];
export function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export function buildScene(i){
 const th=THEMES[i],r=rng(9000+i*7717),props=[];
 const rows=[{y:118,s:.66,n:9},{y:252,s:.88,n:9},{y:398,s:1.12,n:9}];
 let id=0;
 rows.forEach((row,ri)=>{
  for(let k=0;k<row.n;k++){
   let type=th.pool[Math.floor(r()*th.pool.length)];
   if(k===4&&ri===1)type='sign'; if(k===1&&ri===0)type='clock';
   if(k===7&&ri===2)type='sign';
   props.push({id:id++,type,x:40+k*67+(r()*14-7),y:row.y+(r()*16-8),s:row.s*(0.92+r()*0.16),
    c:Math.floor(r()*6),seed:Math.floor(r()*1e9),flip:r()<.5,pattern:0,count:2,open:false,shadow:1,rot:0,num:3+Math.floor(r()*6)});
  }});
 const diffCount=14+Math.floor(i/2);
 const order=[...props].sort(()=>r()-.5);
 const diffs=[];const used=new Set();
 const kinds=[...KINDS].sort(()=>r()-.5);
 for(let d=0;d<diffCount;d++){
  let kind=kinds[d%kinds.length];
  let cand=order.find(p=>!used.has(p.id)&&(kind!=='sign'||p.type==='sign'||p.type==='clock')&&(kind!=='rotate'||['balloon','umbrella','bird','sign','boat'].includes(p.type))&&(kind!=='open'||['house','stall','umbrella','tower','cart'].includes(p.type))&&(kind!=='flip'||['boat','bird','house','sign','cart','lamp','ferris','balloon'].includes(p.type))&&(kind!=='shadow'||p.s>.8));
  if(!cand){kind='vanish';cand=order.find(p=>!used.has(p.id));}
  if(!cand)break;
  used.add(cand.id);
  const diff={id:d,propId:cand.id,kind,x:cand.x,y:cand.y,r:42*cand.s+14};
  if(kind==='swap'){
   const other=order.find(p=>!used.has(p.id)&&Math.abs(p.y-cand.y)<40&&Math.abs(p.x-cand.x)>120);
   if(other){used.add(other.id);diff.propId2=other.id;diff.x2=other.x;diff.y2=other.y;}
   else diff.kind='move';
  }
  diffs.push(diff);
 }
 return {index:i,theme:th,props,diffs};
}
export const SCENES=THEMES.map((_,i)=>buildScene(i));
export const TOTAL_DIFFS=SCENES.reduce((a,s)=>a+s.diffs.length,0);
// Return the prop list as drawn on one side. onlyDiff=null means all diffs.
export function sideProps(scene,side,onlyDiff=null){
 const byId=new Map(scene.props.map(p=>[p.id,{...p}]));
 const hidden=new Set();
 for(const d of scene.diffs){
  if(onlyDiff!==null&&d.id!==onlyDiff){
   if(side==='right'&&d.kind==='appear')hidden.add(d.propId);
   continue;}
  const p=byId.get(d.propId);
  if(side==='left'){if(d.kind==='appear')hidden.add(p.id);continue;}
  switch(d.kind){
   case 'vanish':hidden.add(p.id);break;
   case 'move':p.x+=p.x<300?38:-38;p.y-=10;break;
   case 'scale':p.s*=1.52;break;
   case 'flip':p.flip=!p.flip;break;
   case 'pattern':p.pattern=1;break;
   case 'count':p.count=9;break;
   case 'open':p.open=!p.open;break;
   case 'shadow':p.shadow=-2.2;break;
   case 'sign':p.num=p.num+4;break;
   case 'rotate':p.rot=.55;break;
   case 'swap':{const q=byId.get(d.propId2);const tx=p.x;p.x=q.x;q.x=tx;break;}
   case 'appear':break;
  }
 }
 return [...byId.values()].filter(p=>!hidden.has(p.id));
}
