const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const {runs,exact}=require('../v4/math.js');
require('../v4/courses.js');
const read=f=>fs.readFileSync(f,'utf8');
test('每节短课的主公式都有完整 TeX，章节定位存在',()=>{
 for(const c of LandauCourses){
  assert.ok(exact[c.eq],c.key);
  assert.deepEqual(runs(c.eq),[{code:exact[c.eq],raw:c.eq,start:0}]);
  assert.ok(read(c.url+'/'+c.key+'.html').includes('id="'+c.anchor+'"'));
 }
});
test('所有课程表达式使用原文自带 KaTeX 严格编译，保留原词偏移',()=>{
 const katex=require('../sample/assets/katex.min.js');
 let n=0;
 function check(obj){
  if(typeof obj==='string')for(const {code,raw,start} of runs(obj)){
   assert.equal(obj.slice(start,start+raw.length),raw);
   assert.match(katex.renderToString(code,{strict:'error'}),/katex-mathml/);n++;
  }else if(obj&&typeof obj==='object')Object.values(obj).forEach(check);
 }
 check(LandauCourses);
 assert.ok(n>=300);
 assert.equal(runs('检验 f(z) = z̄。')[0].code,'f(z)=\\bar z');
 assert.equal(runs('在 uₓ=vᵧ 时。')[0].code,'u_x=v_y');
});
test('八卷开场的教材及短课入口同时存在，章目录可定位',()=>{
 for(let i=0;i<8;i++){
  const html=read((i?'vol'+(i+1):'sample')+'/index.html');
  assert.ok(html.includes('class="toc-item" href="L'+i+'-01.html"'));
  assert.ok(html.includes('class="toc-ch" id="ch1"'));
  assert.ok(LandauCourses.some(c=>c.key==='L'+i+'-01'));
 }
});
test('全书 178 节可以在课堂按第一段定位，八卷目录只用有效课号',()=>{
 const ids=new Set();
 for(let i=0;i<8;i++){
  const dir=i?'vol'+(i+1):'sample';
  const html=read(dir+'/index.html');
  for(const [,id] of html.matchAll(/class="toc-item" href="(L[0-7]-\d{2})\.html"/g)){
   assert.ok(read(dir+'/'+id+'.html').includes('<h2 id="s-'+id+'-01"'),id);
   ids.add(id);
  }
 }
 assert.equal(ids.size,178);
 const studio=read('v4/studio.js');
 assert.ok(studio.includes("link.href='#'+d.id"));
 assert.ok(!studio.includes('link.href=d.path'));
});
