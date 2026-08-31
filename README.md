# LLM Wiki

团队内部的大语言模型资料库，收录 PDF、PPT/PPTX 和可信网页资料，并以可检索的 Markdown 索引统一访问。

## 内容入口

- [知识库首页](docs/index.md)
- [收录规范](docs/contributing.md)

## 数据来源

本仓库目前同时保留两类 Tech Share 来源，它们可能记录同一场分享，需要按标题、日期、作者和材料链接交叉去重：

- `data/tech-share-list/tech-share-list.xlsx` 是作者登记的分享列表，反映分享人主动填写的排期、标题和材料信息。
- `data/teams/raw/tech-share.json` 是从 Teams `Tech Share` 频道抓取的历史消息归档，包含频道帖子正文、回复、普通参考链接和 Teams 文件卡片。

两者职责不同：登记表更像计划与报名台账，Teams 频道更像实际发布记录。整理进 `docs/` 时，应优先把它们视为互补来源；遇到重复时，以 SharePoint 文件 URL、日期、标题和作者共同判断是否为同一场分享。

当前归档口径是：只有 SharePoint 文件卡片保留在 `attachments` 并进入下载流程；外部网页、论文 PDF、Google Docs/Slides、GitHub、arXiv 等都作为 `links` 保存，用作参考资料而不批量下载。Gamma 链接是一个例外的独立归档对象：它仍保留在 `links` 中，但可另行保存到 `data/teams/gamma/`。

## 本地预览

```powershell
python -m pip install -r requirements.txt
mkdocs serve
```

访问 `http://127.0.0.1:8000`。

`requirements.txt` 已配置清华 PyPI 镜像；若本机配置了其他索引，可在命令中显式指定：

```powershell
python -m pip install -r requirements.txt -i https://pypi.tuna.tsinghua.edu.cn/simple
```

构建静态站点：

```powershell
mkdocs build --strict
```

## 抓取已授权的 Teams 历史资料

在本机 Chrome 中交互式登录后，采集当前账号可见的频道历史帖子、回复、普通链接和 SharePoint 文件卡片：

```powershell
npm install
npm run capture:teams
```

待帖子加载完成后，回到终端按 Enter 开始向历史方向滚动。采集结果持续写入 `data/teams/raw/tech-share.json`：已记录的帖子 ID 会被更新，新增帖子会追加，每累计 10 篇新帖子即写盘一次，结束时也会保存最后不足 10 篇的批次。该目录被 Git 忽略；先审核与脱敏，再将结论整理进 `docs/`。脚本不导出 Cookie、不绕过 Teams 权限，也不会下载或修改频道资料。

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

## 资料存放约定

原始数据和本地抓取缓存放在 `data/`，不提交到 GitHub。审核、脱敏和整理后的 Markdown 资料放在 `docs/`，由 MkDocs 生成站点。

| 类型 | 目录 | 说明 |
| --- | --- | --- |
| 原始登记表、Teams 抓取结果、下载附件 | `data/` | 本地资料源和中间产物，Git 忽略 |
| 整理后的来源页 | `docs/sources/` | 可提交的 Markdown 归档 |
| 主题页 | `docs/topics/` | 可提交的主题索引与总结 |