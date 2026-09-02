# Tech Share LLM Wiki

团队 Tech Share 知识库。项目现在使用现成的 `llm-wiki` CLI：原始资料进入 `raw/untracked/`，确认摄入后由 `wiki ingest` 移到 `raw/ingested/`，知识页维护在 `wiki/concepts/`。

Wiki 维护规则由已安装的 `llm-wiki` 内置 schema 提供；本仓库只补充 Tech Share 的 Teams 抓取、附件归档和文本抽取 workflow skill。

## 常用命令

```powershell
npm install
npm run wiki -- --help
npm run wiki:list -- pages
npm run wiki:ingest -- --all
npm run wiki:query -- "你的问题"
npm run wiki:lint -- --skip-llm
```

`.wikirc.yaml` 保存 LLM provider 配置，已被 Git 忽略。

## 内容入口

- `wiki/index.md`：`llm-wiki` 索引。
- `wiki/concepts/`：已整理的概念页。
- `raw/untracked/`：等待 `wiki ingest` 的新来源。
- `raw/ingested/`：已摄入来源。

## 数据来源

本仓库目前同时保留两类 Tech Share 来源，它们可能记录同一场分享，需要按标题、日期、作者和材料链接交叉去重：

- `data/tech-share-list/tech-share-list.xlsx` 是作者登记的分享列表，反映分享人主动填写的排期、标题和材料信息。
- `data/teams/raw/tech-share.json` 是从 Teams `Tech Share` 频道抓取的历史消息归档，包含频道帖子正文、回复、普通参考链接和 Teams 文件卡片。

两者职责不同：登记表更像计划与报名台账，Teams 频道更像实际发布记录。整理进 `raw/` 时，应优先把它们视为互补来源；遇到重复时，以 SharePoint 文件 URL、日期、标题和作者共同判断是否为同一场分享。

当前归档口径是：只有 SharePoint 文件卡片保留在 `attachments` 并进入下载流程；外部网页、论文 PDF、Google Docs/Slides、GitHub、arXiv 等都作为 `links` 保存，用作参考资料而不批量下载。Gamma 链接是一个例外的独立归档对象：它仍保留在 `links` 中，但可另行保存到 `data/teams/gamma/`。

## 抓取已授权的 Teams 历史资料

在本机 Chrome 中交互式登录后，采集当前账号可见的频道历史帖子、回复、普通链接和 SharePoint 文件卡片：

```powershell
npm install
npm run capture:teams
```

待帖子加载完成后，回到终端按 Enter 开始向历史方向滚动。采集结果持续写入 `data/teams/raw/tech-share.json`：已记录的帖子 ID 会被更新，新增帖子会追加，每累计 10 篇新帖子即写盘一次，结束时也会保存最后不足 10 篇的批次。采集器会保存 `contentHash`、`lastSeenAt` 和 `lastChangedAt`，用于判断这次扫到的帖子内容或附件列表是否发生变化。该目录被 Git 忽略；先审核与脱敏，再抽取到 `raw/untracked/`。脚本不导出 Cookie、不绕过 Teams 权限，也不会下载或修改频道资料。

每个帖子包含 `id`、`links`、`attachments` 与 `replies`：`id` 使用页面真实的 `reply-chain-summary-*` 标识；`links` 是帖子正文中的普通超链接和外部参考资料；`attachments` 只收录可下载的 SharePoint 文件资源，保存 `name`、`href` 与 `source`。采集器会去掉与附件 `href` 完全相同的普通链接，并按 `href` 对重复文件卡片去重，优先保留真实文件名。`replies` 保存已随帖子渲染的作者和正文。需点击“在会话中回复”后才加载的回复，需在下一阶段按线程打开采集。

调试采集器时可限制帖子数：

```powershell
npm run capture:teams -- --max-posts 10
```

默认向上滚动；频道历史需要反向加载时可指定 `down`：

```powershell
npm run capture:teams -- --max-posts 100 --direction down
```

可用像素设置每次滚动距离。未设置时默认滚动帖子流可视高度的 $80\%$；较小距离会增加重叠、降低漏帖风险：

```powershell
npm run capture:teams -- --max-posts 100 --scroll-distance 400
```

采集器从 Teams 文件卡片的 `aria-label` 提取 SharePoint 链接。外部网页、论文 PDF、Google Docs/Slides、GitHub、arXiv 等不会进入 `attachments`，只作为 `links` 供后续整理参考。

采集器固定连接一个常驻的专用 Teams Chrome。先启动浏览器：

```powershell
npm run teams:browser
```

在首次打开的 Chrome 中登录、进入 `Tech Share` 频道并保持窗口开启。后续采集使用：

```powershell
npm run capture:teams -- --max-posts 100
```

采集器连接本机 `9222` 调试端口中的已打开 Chrome，不会启动新浏览器或访问登录页。

对采集结果中的 SharePoint 附件，可下载到 Git 忽略的 `data/teams/files/`；同目录的 `download-manifest.json` 会记录文件与来源帖子的对应关系。下载器只处理 SharePoint `attachments`，不会批量下载外部参考链接：

```powershell
npm run download:attachments -- data/teams/raw/tech-share.json
```

无法下载的 SharePoint 附件会写入清单的 `unresolved` 项，供后续从 SharePoint 资料列表补链或手动核对。

## 归档 Gamma 链接

Teams 历史消息中有若干 `https://gamma.app/docs/...` 链接，它们不是 SharePoint 附件，也不进入 `download:attachments`。如果需要离线留存这些 Gamma 页面，可使用独立脚本读取 raw JSON 中的 Gamma links，并保存到 Git 忽略的 `data/teams/gamma/`：

```powershell
npm run download:gamma -- data/teams/raw/tech-share.json
```

脚本会为每个 Gamma 链接保存渲染后的 PDF，并写入 `data/teams/gamma/gamma-manifest.json`。PDF 先写入 `.download.pdf` 临时文件，成功校验后再重命名；如果断电或中断，重新运行时会跳过已经存在且有效的 PDF，并继续处理剩余链接。执行前需要先启动并保持本机调试 Chrome：

```powershell
npm run teams:browser
```

只查看当前待归档的 Gamma 链接，不写文件：

```powershell
npm run download:gamma -- data/teams/raw/tech-share.json --list
```

当前实现不依赖 Gamma 官方 API，因为现有目标是归档 Teams 历史消息里的已存在链接；浏览器渲染导出能同时处理公开链接和需要登录态的链接。若后续确认 Gamma 提供稳定的文档导出 API，可把该脚本的页面渲染步骤替换为 API 导出，并继续沿用同一个 `gamma-manifest.json`。

## 抽取为 llm-wiki raw 来源

下载完成后，把 Teams 消息、SharePoint 文件和 Gamma PDF 抽取成 `llm-wiki` 可摄入的 Markdown：

```powershell
npm run extract:text
```

输出写入 `raw/untracked/tech-share/`。每条 Teams 历史消息会生成一个目录，包含：

- `message.md`：帖子元数据、普通 links、SharePoint attachments 和正文。
- `presentation.md`：对应 SharePoint PDF/PPTX/DOCX 与 Gamma PDF 的文字抽取结果；只有存在可抽取文档时才生成。

脚本默认跳过与 `raw/ingested/tech-share/` 中已摄入 `message.md` 完全一致的消息；如果帖子正文、链接或附件列表发生变化，例如后来补了 PPTX，会重新写入 `raw/untracked/tech-share/` 等待 `wiki ingest`。需要重抽时使用：

```powershell
npm run extract:text -- --force
```

抽取后运行：

```powershell
npm run wiki:ingest -- --all
```

## 资料存放约定

原始数据和本地抓取缓存放在 `data/`，不提交到 GitHub。可摄入 Markdown 来源放在 `raw/`，知识页放在 `wiki/`，由 `llm-wiki` 维护。

| 类型 | 目录 | 说明 |
| --- | --- | --- |
| 原始登记表、Teams 抓取结果、下载附件 | `data/` | 本地资料源和中间产物，Git 忽略 |
| 待摄入来源 | `raw/untracked/` | 新抽取或手工添加的 Markdown 来源 |
| 已摄入来源 | `raw/ingested/` | `wiki ingest` 处理后的来源 |
| 知识页 | `wiki/concepts/` | `llm-wiki` 维护的概念页 |