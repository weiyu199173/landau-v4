/* Stateless SVG models for classroom and catalogue. */
(function(root){
'use strict';
const mint='#81e8cf',gold='#ffbf77';
function path(fn,color,width=3,max=600){let pts='';for(let x=0;x<=max;x+=2)pts+=x+','+fn(x).toFixed(2)+' ';return '<polyline fill="none" stroke="'+color+'" stroke-width="'+width+'" points="'+pts+'"/>'}
const dot=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+c+'"/>',txt=(x,y,s)=>'<text x="'+x+'" y="'+y+'" font-size="21" fill="#d5ebef" text-anchor="middle">'+s+'</text>',line=(x,y,u,v,c)=>'<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+c+'" stroke-width="3"/>';
function render(model,n){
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
