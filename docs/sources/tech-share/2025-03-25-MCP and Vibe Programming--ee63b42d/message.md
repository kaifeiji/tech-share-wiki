# MCP and Vibe Programming

- Message ID: reply-chain-summary-1742878582660
- Author: Moxie Zhang
- Posted: 2025-03-25T04:56:22.660Z
- Presentation sources: 0

## Links

- [https://www.ruanyifeng.com/blog/2025/04/trae-mcp.html](https://www.ruanyifeng.com/blog/2025/04/trae-mcp.html)
- [Model Context Protocol (MCP)](https://modelcontextprotocol.io/introduction)
- [ArcGIS Earth Automation API](https://doc.arcgis.com/en/arcgis-earth/automation-api/overview.htm)
- [已有的 Automation API 的测试](https://devtopia.esri.com/runtime/arcgis-earth-test/tree/main/Python/win/automation_api)
- [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk)
- [Cursor](https://www.cursor.com/)
- [arcgis-earth-mcp-server](https://devtopia.esri.com/xuew8412/arcgis-earth-mcp-server)
- [Claude](https://modelcontextprotocol.io/quickstart/user)
- [arcgis-earth-mcp-server.mp4](https://esriis.sharepoint.com/:v:/s/ArcGISEarthBeijing/EdNmHo1JighHpMzXjYZ50h8ByjGi5uWun1jpy_FtHilyEQ?e=aTr5MC&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0%3D&isSPOFile=1&xsdata=MDV8MDJ8fDA2MmZkNzgyNmQyNjRkMmJhNzE0MDhkZDgxNzAyYTVmfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2Mzg4MDkwNDA5MDM3MTA0ODR8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxMM1JsWVcxekx6RTVPbVEwT0RVMVpEUTFNREUwWmpSa1pEbGlNRFU0TURreE1XVXdObUl4TVRKalFIUm9jbVZoWkM1emEzbHdaUzlqYUdGdWJtVnNjeTh4T1RveE5tTmpPR1F5TWpka056TTBORFUzT1RFeU5XSTJNVEUzWW1SaE1XSTJaVUIwYUhKbFlXUXVjMnQ1Y0dVdmJXVnpjMkZuWlhNdk1UYzBOVE13TnpJNE9Ua3dOZz09fDY4ZjRhYWM4ZjlkMTRlNjhhNzE0MDhkZDgxNzAyYTVmfDJmNTc5OThjMTNlYTQ1NDZiZmZkNmJhMGE2MzA5MmQ4&sdata=c2xxOFgvL056dXJpMnNQak93K05lYlF6cStBZTlaK043UHRBZFhpVldCUT0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com)
- [Introduction - Model Context ProtocolGet started with the Model Context Protocol (MCP)modelcontextprotocol.io](https://modelcontextprotocol.io/introduction)

## Attachments


## Raw Message

MCP and Vibe Programming
We need to incorporate MCP into existing tech to allow legacy systems exposure to the AI.
And, Vibe Programming is how a software engineer survives the AI age.
Jody Zheng Liu
2025/4/22 15:17
巨头的新战场：AI 编程 IDE（暨 字节 Trae 调用 MCP 教程）https://www.ruanyifeng.com/blog/2025/04/trae-mcp.html
Xuewen Zhang
2025/4/22 15:34
Earth 最近正在尝试相关的开发，主要是根据 Model Context Protocol (MCP) 官方文档，结合 Earth 已有的 ArcGIS Earth Automation API 能力，根据以前已有的 Automation API 的测试，结合 MCP Python SDK，以 Cursor 搭配 Claude 3.7 Sonnet 为主要编程工具（Vibe Programming part），开发了一个 arcgis-earth-mcp-server, 其中把 MCP 核心的概念如 server, tools, prompts, resources 等都尝试了。结合 Earth Automation API 的功能，可以让 Earth 与 MCP Client 联动起来。
下面的视频是整个使用过程：通过在 MCP Client （Claude）中配置好对应的 MCP Server，然后就可以直接在 Claude 对话框中根据不同的任务直接调用相应的 Tools，比如 set camera, flight, add drawing,  delete layers...
arcgis-earth-mcp-server.mp4
接下来想继续做的包括：
如何完善这个 Server 本身
整合 ArcGIS Location Services 和 Portal Services (as MCP Servers)
考虑如何将 Earth 作为一个 MCP Host + Client 去接入其他 MCP Servers 等等
arcgis-earth-mcp-server.mp4
ArcGISEarthBeijing > O - AI
正在加载...
Introduction - Model Context Protocol
Get started with the Model Context Protocol (MCP)
modelcontextprotocol.io
