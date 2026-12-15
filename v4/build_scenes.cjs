// Original, deterministic scene illustrations. No network or animation loop.
// Run node v4/build_scenes.cjs [--check] to refresh or verify the eight plates.
const fs=require('node:fs'),path=require('node:path');
const inks=['#70c8f2','#ffd496','#fdad78','#8ad8ff','#a4e9fb','#53f6be','#ffbc80','#bcafff'];
const shadows=['#1a5779','#754b36','#733253','#344098','#204689','#14666c','#983d26','#64458f'];
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const num=n=>+n.toFixed(2);
function scene(k){
 let seed=139+k*933;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const light=inks[k],shade=shadows[k];
 const circle=(x,y,r,c,o=1)=>`<circle cx="${num(x)}" cy="${num(y)}" r="${num(r)}" fill="${c}" opacity="${num(o)}"/>`;
 const curve=(d,c,w,o=1)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" opacity="${num(o)}"/>`;
 const gradient=(id,stops,opts='')=>`<radialGradient id="${id}" ${opts}>`+stops.map(([p,c,o=1])=>`<stop offset="${p}%" stop-color="${c}" stop-opacity="${o}"/>`).join('')+'</radialGradient>';
 const halo=(x,y,r)=>circle(x,y,r,'url(#glow)');
 const star=(x,y,s)=>halo(x,y,s*7)+circle(x,y,s,'#fff')+curve(`M${x-s*4} ${y}h${8*s}M${x} ${y-s*4}v${8*s}`,'white',.65,.7);
 const disk=(x,y,r)=>{
  const bands=seq(56,i=>{
   const h=num((i/56*2-1)*r);
   return curve('M'+(-r)+' '+h+'q'+r+' '+num(r*.28)+' '+2*r+' 0',i%3?'#fde6bf':'#241b32',num(.65+rand()*3),.025+rand()*.11);
  });
  return halo(x,y,r*1.85)+circle(x,y,r+1.5,light,.85)+circle(x,y,r,'url(#globe)')+
   '<g transform="translate('+x+' '+y+')"><clipPath id="limb"><circle r="'+r+'"/></clipPath><g clip-path="url(#limb)">'+bands+'</g></g>';
 };
 const defs=gradient('horizon',[[0,'#071022'],[78,'#091426'],[91,shade],[98,light],[100,'#faffed']])+
 gradient('glow',[[0,light,.88],[14,light,.36],[50,shade,.24],[100,shade,0]])+
 gradient('globe',[[0,'#071022'],[57,'#0b1627'],[80,shade],[94,light],[100,'#fffcdf']],'cx="73%" cy="72%" r="80%"')+
 gradient('dusk',[[0,shade,.65],[80,'#080f20',.1],[100,'#060b16',0]]);
 let art='<rect width="1200" height="480" fill="#060d1b"/>'+circle(742,216,610,'url(#dusk)');
 art+=seq(390,()=>circle(rand()*1200,rand()*480,.3+rand()**4*1.4,rand()<.7?'#dceffe':light,.2+rand()*.74));
 const arc=(cx,cy,r,a,b)=>[num(cx+r*Math.cos(a)),num(cy+r*Math.sin(a)),num(cx+r*Math.cos(b)),num(cy+r*Math.sin(b))];
 if(k===0){
  art+=star(766,123,5)+circle(773,965,828,'#98e3ff')+circle(773,974,836,'url(#horizon)');
  art+=seq(25,i=>curve(`M0 ${340+i*7} Q470 ${-40+i*8} 1200 ${238+i*9}`,light,1,.13));
  art+=seq(4,i=>curve('M'+seq(121,j=>j*10+' '+num(300+Math.sin(j*.17+i*.5)*50+i*15)+' '),i===0?'#fff9cb':light,2,.95-i*.2));
 }else if(k===1){
  const rings=front=>seq(38,i=>{
   const x=192+i*4+(i>24?22:0),y=num(x*.205);
   return curve(`M${-x} 0A${x} ${y} 0 0 ${front?0:1} ${x} 0`,i%7?light:'#fffdea',i%4?1:3,.2+rand()*.6);
  });
  art+='<g transform="translate(757 238) rotate(-17)">'+rings(false)+disk(0,0,149)+rings(true)+'</g>'+star(1021,91,3);
 }else if(k===2){
  art+=seq(5,i=>`<ellipse cx="731" cy="240" rx="${230+i*25}" ry="${102+i*9}" fill="none" stroke="#efbe95" stroke-opacity=".32" transform="rotate(-18 731 240)"/>`);
  art+=halo(549,316,228)+circle(549,316,48,'#ffe0ae')+star(550,316,22)+disk(908,162,100)+star(848,88,4);
 }else if(k===3){
  art+=seq(86,i=>{
   const r=52+rand()*451,[x,y,u,v]=arc(756,238,r,i*2,i*2+.12+rand()*2.4);
   return curve(`M${x} ${y}A${num(r)} ${num(r)} 0 0 1 ${u} ${v}`,i%5?light:'#ffe1b6',.45+rand()*2,rand()*.72);
  })+halo(756,238,180)+star(756,238,6)+star(872,122,4);
 }else if(k===4){
  art+=seq(90,i=>{const [x,y]=arc(760,240,290+rand()*460,i,i);return curve(`M${x} ${y} L${760+(x-760)*.26} ${240+(y-240)*.26}`,light,1,rand()*.34)});
  art+=seq(16,i=>`<ellipse cx="760" cy="${240+(i%2?1:-1)*(25+Math.floor(i/2)*32)}" rx="${34+Math.floor(i/2)*38}" ry="${6+Math.floor(i/2)*7}" stroke="${light}" fill="none" stroke-opacity=".55"/>`)+star(760,240,13);
 }else if(k===5){
  art+=seq(280,i=>{const x=130+i*4,y=num(236+52*Math.sin(i*.034)+29*Math.sin(i*.078));return curve(`M${x} ${y}l60 ${-num(65+45*Math.cos(i*.033)+rand()*41)}`,i%6?light:'#938eff',3,.08+rand()*.42)});
  art+=circle(720,1153,881,'#bcecff')+circle(720,1158,884,'url(#horizon)')+star(620,279,4);
 }else if(k===6){
  art+=halo(734,236,432)+seq(45,i=>{const r=122+rand()**2*141,[x,y,u,v]=arc(734,236,r,i,i+rand()*3);return curve(`M${x} ${y}A${num(r)} ${num(r)} 0 0 1 ${u} ${v}`,i%3?light:'#fff5d7',rand()*3,.52)});
  art+=seq(14,i=>curve('M130 '+(258+i*2)+' Q455 '+(235+i*3)+' 555 '+(184+i*4)+' C630 '+(-10+i*6)+' 847 '+(34+i*6)+' 903 '+(154+i*5)+' Q980 '+(235+i*4)+' 1200 '+(196+i*2),i%4?light:'#fff2d2',1.3,.46));
  art+=circle(734,236,124,'#fbdda2')+circle(734,236,121,'#040912')+star(640,155,7);
 }else{
  art+=seq(36,i=>curve(`M0 ${285+i*6} C360 ${45-i*8} 525 ${420+i*7} 735 ${213+i*3}S1030 ${65+i*12} 1200 ${155+i*4}`,i%5?light:'#80ffdf',1.4,.43));
  art+=halo(735,244,290)+star(831,176,6)+star(588,342,3);
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 480" width="1200" height="480"><defs>${defs}</defs>${art}</svg>\n`;
}
for(let i=0;i<8;i++){
 const dest=path.join(__dirname,'scenes',String(i+1)+'.svg'),svg=scene(i);
 if(process.argv.includes('--check'))require('node:assert/strict').ok(fs.readFileSync(dest,'utf8')===svg,dest);
 else fs.writeFileSync(dest,svg);
}
