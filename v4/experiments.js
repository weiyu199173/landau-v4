/* Stateless SVG models for classroom and catalogue. */
(function(root){
'use strict';
const mint='#81e8cf',gold='#ffbf77';
function path(fn,color,width=3,max=600){let pts='';for(let x=0;x<=max;x+=2)pts+=x+','+fn(x).toFixed(2)+' ';return '<polyline fill="none" stroke="'+color+'" stroke-width="'+width+'" points="'+pts+'"/>'}
const dot=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+c+'"/>',txt=(x,y,s)=>'<text x="'+x+'" y="'+y+'" font-size="21" fill="#d5ebef" text-anchor="middle">'+s+'</text>',line=(x,y,u,v,c)=>'<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+c+'" stroke-width="3"/>';
function render(model,n){
 if(model==='shift'){
  const a=n/10,axes=line(30,204,575,204,'#8092a2')+line(300,12,300,220,'#8092a2');
  const curve=(d,color)=>path(x=>204-30*((x-300)/60-d)**2,color,4);
  const labels=[-4,-2,0,2,4].map(t=>txt(300+t*60,236,t)).join('');
  return [axes+labels+curve(0,mint)+curve(a,gold)+dot(300,204,mint)+dot(300+60*a,204,gold)+txt(575,193,'x')+txt(45,36,'y'),
   '最低点 ('+a+', 0)　·　'+(n===0?'两线重合':(n>0?'向右':'向左')+Math.abs(a)+' 个单位')];
 }
 if(model==='epsilon'){
  // Compare integers so 1/10 is never treated as strictly inside a 0.10 band.
  const edge=208-n*3.6,x=k=>k*22+22,first=Math.floor(100/n)+1;
  let svg='<rect x="45" y="'+edge+'" width="525" height="'+(208-edge)+'" fill="#81e8cf19"/>';
  svg+=line(45,208,570,208,'#8092a2')+line(45,15,45,208,'#8092a2')+line(45,edge,570,edge,gold);
  for(let k=2;k<=24;k++){
   svg+=dot(x(k),208-360/k,n*k>100?mint:gold);
   if(k===2||k%4===0)svg+=txt(x(k),235,k);
  }
  return [svg+txt(26,edge+4,'ε')+txt(581,235,'n')+txt(295,23,'aₙ = 1/n'),
    'N = '+(first-1)+'　·　从第 '+first+' 项起，全部严格落入误差带'];
 }
 if(model==='rotate'){
  const rad=n*Math.PI/180,a=Math.cos(rad),b=Math.sin(rad);
  const fmt=x=>Math.abs(x)<.0005?'0':String(+x.toFixed(3));
  const X=300+96*a,Y=125-96*b;
  const svg=line(138,125,462,125,'#8092a2')+line(300,10,300,240,'#8092a2')+
    '<circle cx="300" cy="125" r="96" stroke="#85aab6" fill="none" stroke-dasharray="4 4"/>'+
    line(300,125,396,125,gold)+line(300,125,X,Y,mint)+dot(396,125,gold)+dot(X,Y,mint)+
    txt(417,119,1)+txt(180,119,'−1')+txt(317,23,'i')+txt(320,239,'−i')+txt(500,132,'实轴')+txt(253,25,'虚轴');
  return [svg,'坐标 ('+fmt(a)+', '+fmt(b)+')　·　模 1（坐标保留至三位小数）'];
 }

 if(model==="braking"){
 let s=n*n/10,x=300+1.55*Math.sign(n)*s;
 return [line(52,134,548,134,'#708694')+line(300,58,300,160,'#708694')+line(300,134,x,134,mint)+dot(x,134,gold)+txt(x,95,'停车')+[-160,-80,0,80,160].map(a=>txt(300+1.55*a,182,a)).join('')+txt(300,226,'位置 x（m）'),'距离 '+s+' m　·　位移 '+Math.sign(n)*s+' m'];
 }
 if(model==="secant"){
 const h=n/100,y=x=>216-46*x,f=x=>(x-50)/230;
 return [line(50,216,580,216,'#678295')+line(50,216,50,12,'#678295')+path(x=>y(f(x)**2),mint,4)+path(x=>y(2*f(x)-1),'white',2)+path(x=>y(1+(2+h)*(f(x)-1)),gold)+dot(280,y(1),mint)+dot(280+230*h,y((1+h)**2),gold)+txt(280,242,'1 s')+txt(510,242,'2 s')+txt(120,32,'位置（m）')+txt(26,y(4),4)+txt(26,y(1),1),'割线斜率 '+(2+h).toFixed(2)+' m/s　·　切线斜率 2 m/s']
 }
 if(model!=="light")throw Error("Unknown experiment "+model);
 const v=n/100;
 return [line(60,202,560,202,'#708694')+line(60,202,60,12,'#708694')+line(60,110,560,18,gold)+line(60,110,560,110,mint)+line(60+n*5,202,60+n*5,110-v*92,'#aac4cc')+dot(60+n*5,110-v*92,gold)+dot(60+n*5,110,mint)+txt(30,116,'c')+txt(30,25,'2c')+txt(60,233,0)+txt(310,233,'v / c')+txt(560,233,1)+txt(178,44,'光的预测速度'),'经典 '+(1+v).toFixed(2)+'c　·　相对论 '+((1+v)/(1+v)).toFixed(2)+'c']
}

root.LandauExperiments={render,path,mint,gold};
})(globalThis);
