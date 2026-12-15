# LANDAU IV · 数理炼气篇

[在线网站](https://weiyu199173.github.io/landau-v4/) · [实时任务记录](https://github.com/weiyu199173/landau-v4/issues?q=is%3Aissue+sort%3Aupdated-desc) · [正在合并的工作](https://github.com/weiyu199173/landau-v4/pulls) · [最近提交](https://github.com/weiyu199173/landau-v4/commits/main/) · [发布记录](https://github.com/weiyu199173/landau-v4/actions)

## 接手开发，从这里开始

1. 打开[实时任务记录](https://github.com/weiyu199173/landau-v4/issues?q=is%3Aissue+sort%3Aupdated-desc)，先看最近更新，再读目标阶段的清单与评论。**按具体任务号找最后一条交接**，同时核对开放 PR 与分支，避免多人重复开工。
2. 查 [详细开发计划](docs/PLAN.md) 的依赖、起始条件与验收。若没有更新的交接，首个主任务为 [D2-01 本机数据契约](https://github.com/weiyu199173/landau-v4/issues/2)。并行可做 D1 兼容验收或 D3-01 试样盘点。
3. 在对应阶段单认领，创建独立分支。中断前先推送，再按下方模板记录下一步。接手未合并工作从交接分支继续，不要直接从 main 重做。

|阶段与实时记录|负责范围|跟踪单位|
|---|---|---|
|[D1 · #1](https://github.com/weiyu199173/landau-v4/issues/1)|课程发现、课堂交互与兼容性|5 项|
|[D2 · #2](https://github.com/weiyu199173/landau-v4/issues/2)|学习中心、错题、笔记与数据恢复|7 项|
|[D3 · #3](https://github.com/weiyu199173/landau-v4/issues/3)|跨卷抽样、独立审校与 178 节台账|6 项|
|[D4 · #4](https://github.com/weiyu199173/landau-v4/issues/4)|知识路径、实验室与全局检索|6 项|
|[D5 · #5](https://github.com/weiyu199173/landau-v4/issues/5)|全站回归、试学、性能与回退|5 项|

[产品需求](v4/PRD.md) · [教学与验收标准](v4/README.md) · [178 节课程台账](docs/COURSES.md) · [归档快照](https://github.com/weiyu199173/landau-v4/tree/archive/v4-requirements-2.0) · [AI 协作指引](AGENTS.md)

## 进度记录约定

- GitHub 自动保存已推送的提交、分支和 PR 历史。**实时状态由执行者在阶段 Issue 留言**。开始、每次可恢复提交、遇阻、暂停、换人、提交复核、上线和验收时立即更新。按任务号单独写，保留前序评论。未推送的本地编辑和聊天内容不会自动同步。
- 状态为 可认领 → 进行中 → 待复核 → 已合并待部署 → 已上线待验 → 已验收。可随时标 暂停 或 阻塞，写明是否释放和解除条件。已验收才打勾，整阶段通过再关单。保持阶段单开放至全部子项验收，PR 用 Refs #编号 关联。
- 认领先评论再刷新；若同一任务同时认领，先留言者负责，后者另选或约定拆分。暂停且明确释放的任务可接手；正在进行或原因不明先协调。不同 ChatGPT 共用账号时另写角色或会话代号。
- 突然断线时查最近评论、分支最新提交、PR 和检查结果。先补一条“恢复核查”，列出已证实和未知项，重跑未确认测试后继续。不把未推送内容推断为完成。

### 复制到任务评论

```text
任务号 / 状态 / 负责人或会话代号 / 时间及时区
分支 / 基线 SHA / 已推送 SHA 或 PR
已完成 / 测试命令、环境、结果、线上证据
停止位置（文件、函数、课号） / 未完成与阻塞 / 是否释放
下一步（第一条可执行动作） / 预计剩余人日
```

### 交给朋友或新 ChatGPT 会话

> 继续 weiyu199173/landau-v4。先读根 README、AGENTS.md 和 docs/PLAN.md，再查 GitHub 阶段 Issue 的最新交接、开放 PR 和远端分支。告诉我你接哪项、从哪个提交继续。认领后按该项验收标准执行，每次推送、暂停或验收都回写 Issue。只操作 V4，不依赖旧对话。

仓库公开，可直接分享此页。直接推送需具备相应 GitHub 权限。无写入权限时可通过个人 fork 和 PR 提交。其他 ChatGPT 账号需用自己的 GitHub 连接；若该会话只能读，交付补丁和待粘贴的交接文本，明确未写回。无需共享账号或凭证。

## 本地检查与交付

从完整仓库根目录运行，使用 Python 3 与 Node.js，无需安装前端依赖。

```sh
python3 v4/build_catalog.py --check
node --check v4/studio.js
node --check v4/catalog.js
python3 -m http.server 8000 --bind 127.0.0.1
```

检查根首页、#books、#L0-01、#L1-03、#L4-01。目录变化后运行 python3 v4/build_catalog.py 并提交生成文件。正式页面由 main 根目录发布到 GitHub Pages，核验线上地址后再回写结果。旧版 V3 和归档分支保持不动。
