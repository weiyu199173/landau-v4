# 互动短课 · 协作开发说明

从 [试样清单](PILOT.md) 选择课号，先在 [D3 任务单](https://github.com/weiyu199173/landau-v4/issues/3) 认领。先保留原文与锚点，再做短课。一个课号一个 JSON 文件。共同维护实验渲染器时先说明自己负责的模型名。

## 制作

1. 参考 [第一课](../v4/lessons/L0-01.json) 新建 v4/lessons/课号.json。用原课 key、book、url 和 anchor。url 是目录名，anchor 是原文正文 ID。order 是唯一首页推荐序号，课堂与星图按课号排序。前三个位置属于主页样板。
2. title、q、intro 是标准课名、提问和条件。objective 写可独立复算的能力，skill 写基础知识，requires 写已核实的前置课号。前置仍可点击阅读，不阻挡学习。所有文本用纯文本和 Unicode 数学符号，不嵌入 HTML。
3. ask 和 quiz 分别是预测和迁移题。opts/tips、answers/hints 各自按三个选项逐项配对；correct 与 right 均从 0 编号。已发布题目不能重排选项或直接更换含义。若需换题，应先迁移记录中的题号与版本，再升级 questionVersion。详见 [数据契约](LEARNING.md)。
4. term、def、eq、stepsTitle、steps、summary 分别承载术语、解释、核心公式、三步标题、三步推导和结论。formulaId 取课号加 /core，当前每节只有一个可收藏的核心公式。原版卡片资源不在这里改动。guide 需填写英文名 english、具体例子 example、符号和单位 symbols、适用条件 condition、反例或易混点 pitfall、有效的其他课号 related。链接落到实际讲解该概念的段落。
5. model 在 v4/experiments.js 中指向纯函数，输入整数 n，输出 SVG 片段和等价文字。画布为 600 × 250，标单位、图例和模型假设。读数按 n/scale 显示，min、max、init 为整数。写明变化量、不变量和预期。添加一项独立数值测试，不能只检查是否画图。
6. 在完整仓库根目录生成并核对。生成物 v4/courses.js 不手改。多人协作时合并各自 JSON 后统一再生成，避免把别人的课覆盖掉。

~~~sh
python3 v4/build_catalog.py --check
node v4/build_courses.cjs
node v4/build_courses.cjs --check
node --test tests/*.test.cjs
node --check v4/studio.js
~~~

## 发布

提交源文件、渲染器、测试、生成物以及对应的资源版本。核对首页前三课、目录筛选、学习中心、笔记、旧版进度和原文回跳。整轮结束后统一运行 [五档视口回归](https://weiyu199173.github.io/landau-v4/tests/viewport.html)。这项检查覆盖三节基准课，新增课程应追加对应验收用例。手机真机、Safari 和独立学科审校另行记录。更新 [台账](COURSES.md) 和阶段单。只通过脚本检查的内容不可标为整课已验收。


## 跨页与版本

新增互动短课时，原版全文应能回到同一课号。运行课程生成器后执行 tests/space.test.cjs 核对映射。课程包结构改变时同步提高 index.html 中 courses.js 和依赖它的脚本版本。保持原先的题号、笔记原句和存储版本。分卷场景由课号的卷索引决定，见 [SPACE.md](SPACE.md)。

## 每节必检 · 从导读升级成实验

按 [视觉基准](SPACE.md) 核对卷景。把核心公式登记到 v4/math.js 的 exact，步骤保留可用于笔记锚点的纯文本。检查实验图的横纵轴、图例和读数单位。实验整数刻度 n 对应实际数值 n/scale，禁止用四舍五入后的字符串判断边界。固定读数只在当前课堂保留，重置参数保留对照，切换课程清空对照。

在 tests/courses.test.cjs 补独立复算。tests/routes.test.cjs 自动逐课验证卷景、精调、固定、重置和续学。同步更新 tests/viewport.html 的参数、总数与备份差值。若 tests/reading.html 选中的导读课升级，改用下一节真实导读课及其锚点。每两节本测通过即统一上传部署，整轮结束后集中做浏览器验收。工程自测与独立审校分开记录。
