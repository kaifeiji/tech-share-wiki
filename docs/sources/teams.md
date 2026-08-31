# Teams 频道

Teams 频道是原始讨论与附件的权威来源；Wiki 保存可复用的结论、上下文与可访问的原帖链接。不要把完整聊天记录直接复制到仓库。

## 整理流程

1. 在频道中筛选包含模型评测、技术决策、实践复盘、资料分享或明确结论的帖子。
2. 按一个讨论串建立一条候选记录，合并主帖与关键回复，避免按单条消息碎片化收录。
3. 将结论归入模型页或专题页；只有跨主题且可持续更新的内容才建立独立页面。
4. 在 Wiki 条目中保留 Teams 原帖链接和关联附件链接，原始材料仍留在 Teams/SharePoint。
5. 涉及个人信息、客户信息、凭据或内部敏感决策时，仅记录经批准的脱敏结论，并遵守团队保留策略。

## 条目模板

```markdown
### 主题标题

- 原帖：[Teams 讨论](https://teams.microsoft.com/l/message/...)
- 讨论时间：YYYY-MM-DD
- 参与者：团队/角色，不记录不必要的个人信息
- 标签：`gemma` `推理` `评测`
- 结论：可执行、可验证的结论。
- 背景：问题、约束或适用范围。
- 关键依据：关联回复、附件或外部来源的链接。
- 待办：仍需验证的事项；无则删除此项。
```

## 首轮迁移

先处理最近三个月或置顶的高价值讨论，按“模型 / 专题 / 决策”打标签。每周处理少量讨论串并清空频道内的待整理标记，比一次性迁移全部历史记录更易保持内容质量。

## 自动化边界

需要批量盘点时，可由具备 Microsoft 365 管理批准的人员通过 Microsoft Graph 读取频道消息并导出清单。自动化只生成候选条目，摘要、脱敏和归类仍需人工审核；不要在仓库提交访问令牌或完整消息导出。

## 本地抽取文本

下载完成后，可把 SharePoint 文件和 Gamma PDF 抽取成面向检索/LLM 处理的纯文本语料：

```powershell
npm run extract:text
```

抽取结果写入 `docs/sources/tech-share/`。每条 Teams 历史消息都会按 `tech-share.json` 中帖子正文第一行标题建立目录，目录内包含：

- `message.md`：原始帖子元数据、普通 links、SharePoint attachments 和正文。
- `presentation.md`：对应 SharePoint PDF/PPTX/DOCX 与 Gamma PDF 的文字抽取结果，按来源文件分节；只有存在可抽取文档时才生成。

没有可抽取文件的消息也会生成目录，但只包含 `message.md`。脚本只生成 Markdown 文本，不复制原始 PDF/PPTX/DOCX。原始文件仍保存在 `data/teams/files/` 和 `data/teams/gamma/`。如果包含材料的 `presentation.md` 已存在且非空，脚本会跳过该场分享；需要强制重抽时使用：

```powershell
npm run extract:text -- --force
```

## LLM Wiki 编译流程

本仓库采用分层的 LLM Wiki 工作流，避免把原始抓取、自动抽取文本和正式知识页面混在一起：

| 层级 | 目录 | 作用 |
| --- | --- | --- |
| 原始层 | `data/teams/raw/`、`data/teams/files/`、`data/teams/gamma/` | 保存 Teams 抓取结果、SharePoint 文件和 Gamma PDF。 |
| 来源层 | `docs/sources/tech-share/` | 每条 Teams 消息一个目录，保留 `message.md` 和可选 `presentation.md`，作为可追溯证据。 |
| 编译层 | `docs/topics/` | 已发布的主题页面，记录跨分享的结构化知识。 |

从来源层进入主题层时，使用仓库内的 VS Code prompt 直接生成正式专题页：

1. 运行 `/Plan Tech Share Topics`，根据 `docs/sources/tech-share/` 生成或更新 `docs/topics/_plan.md`。
2. 运行 `/Compile All Tech Share Topic Drafts`，根据 plan 批量生成 `docs/topics/<topic>.md`。
3. 需要单独重编某个主题时，运行 `/Compile Tech Share Topic Draft <topic-slug>`。

编译规则：

- 每条非平凡结论都要反链到 `message.md` 或 `presentation.md`。
- 区分团队分享内容和帖子中引用的外部资料。
- 乱码、OCR 质量差、纯参考报告、非原创材料只作为来源备注，不应编译成正式结论。
- 不把 `docs/sources/tech-share/` 的长文本整段复制到 topics；topics 只保留结构化摘要、模式、案例和可复用结论。
- 批量编译直接写入正式 `docs/topics/<topic>.md` 页面。
- 正式 topic 更新后运行 `python -m mkdocs build --strict` 做链接和构建检查。