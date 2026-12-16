const test=require('node:test'),assert=require('node:assert/strict');
require('../v4/courses');require('../v4/experiments');
function check(key,reference,pre,post,expect){
 const c=LandauCourses.find(x=>x.key===key);
 assert.deepEqual([c.correct,c.right],[pre,post]);
 for(let n=c.min;n<=c.max;n++){
  const [svg,text]=LandauExperiments.render(c.model,n);
  if(n===c.init)assert.ok(text.includes(expect),text+" vs "+expect);
  const val=Number(svg.match(/data-value="([^"]+)"/)[1]);
  const target=reference(n);
  assert.ok(Math.abs(val-target)<=1e-7*Math.max(1,Math.abs(target)),key+' '+n+' '+val+' vs '+target);
  assert.ok(text.length>4&&svg.includes('<text'));
 }
}
test('L6-02 · 极坐标度规',()=>check('L6-02',n=>n/50,1,0,'弧长（米） 0.4'));
test('L6-03 · 对偶配对',()=>check('L6-03',n=>60/n,2,1,'矢量分量 3'));
test('L6-04 · 极坐标联络',()=>check('L6-04',n=>10/n,0,2,'联络系数 0.5'));
test('L6-05 · 大圆测地线',()=>check('L6-05',n=>Math.PI*n/180-Math.sqrt(2-2*Math.cos(n*Math.PI/180)),1,0,'弧弦差 0.0472'));
test('L6-06 · 球面和乐',()=>check('L6-06',n=>n/40,2,0,'转角（弧度） 0.375'));
test('L6-07 · 曲率分量计数',()=>check('L6-07',n=>n*n*(n*n-1)/12,1,2,'独立分量 20'));
test('L6-08 · 球面标量曲率',()=>check('L6-08',n=>200/n**2,0,1,'标量曲率 0.5'));
test('L6-09 · 缩并比安基恒等式',()=>check('L6-09',n=>(5-n)/10,2,0,'散度系数 0'));
test('L6-10 · 牛顿极限匹配',()=>check('L6-10',n=>n*.125,0,2,'牛顿源项倍数 1'));
test('L6-12 · 史瓦西因子',()=>check('L6-12',n=>(n-10)/n,1,0,'时间项因子 0.5'));
test('L6-13 · 弱场光线偏折',()=>check('L6-13',n=>2/(n*.1),2,1,'偏折角（毫弧度） 1'));
test('L6-14 · 静止钟与红移',()=>check('L6-14',n=>Math.sqrt((n-10)/n),0,2,'远方频率比 0.866'));
test('L6-15 · 光子球有效势',()=>check('L6-15',n=>675*(n-10)/n**3,1,0,'归一化势 1'));
test('L6-16 · 克雷奇曼标量',()=>check('L6-16',n=>(10/n)**6,2,1,'曲率平方比 1'));
test('L6-17 · 黑洞面积熵',()=>check('L6-17',n=>n*n/100,1,0,'熵比 4'));
test('L6-18 · 宇宙学红移',()=>check('L6-18',n=>(10-n)/n,2,1,'红移量 1'));
test('L6-19 · 物质辐射相等时刻',()=>check('L6-19',n=>10/n,1,0,'辐射物质密度比 0.5'));
test('L6-20 · 减速参数',()=>check('L6-20',n=>(10+3*n)/20,2,1,'减速参数 -1'));
test('L6-21 · 引力波差分响应',()=>check('L6-21',n=>n/2500,0,1,'臂差（飞米） 0.004'));
test('L6-22 · 球面八分区面积',()=>check('L6-22',n=>Math.PI*n*n/200,2,0,'三角形面积 6.2832'));
test('L7-02 · 时空间隔分类',()=>check('L7-02',n=>(400-n*n)/100,1,0,'间隔平方 0'));
test('L7-03 · 标量场群速度',()=>check('L7-03',n=>n/Math.sqrt(400+n*n),2,1,'群速度 0.6'));
test('L7-04 · 规范补偿',()=>check('L7-04',n=>(30+n)/10,0,2,'标势贡献 5'));
test('L7-05 · 坡印廷能量收支',()=>check('L7-05',n=>-(10+n)/10,1,0,'储能变化率 -3'));
test('L7-06 · 轴上偶极近似误差',()=>check('L7-06',n=>100/(n*n),2,0,'相对误差（百分数） 1'));
test('L7-07 · 几何光学尺度条件',()=>check('L7-07',n=>1/n,1,2,'波长尺度比 0.1'));
test('L7-08 · 引力作用量尺度',()=>check('L7-08',n=>n**2/100,1,0,'体作用量比 4'));
test('L7-09 · 两地静止钟比较',()=>check('L7-09',n=>Math.sqrt(n/(2*n-20)),2,1,'接收频率比 0.8165'));
test('L7-10 · 双星四极辐射',()=>check('L7-10',n=>(10/n)**5,1,0,'辐射功率比 0.0313'));
