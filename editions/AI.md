# PyDesk Snap · AI 协作版

[English](#english) · **1.4.0-preview.1** · [版本对照](../docs/EDITIONS.md) · [界面与格式](../docs/IDE.md) · [CentOS 7](../docs/CENTOS.md)

点左上角的软件图标切换 24 个工作区。手填或预设的输出带有模拟标识。

包含 Local 的所有功能和独立的本地 MCP 服务。需要浏览器、Python 3.9+，以及支持本地 stdio 的 AI 客户端才能使用 AI。此包不含模型。

1. 完整解压到固定可写目录，先读 [AI 配置与 31 个工具](../README-AI.md)。
2. 使用 Codex CLI 时，双击 Start-AI.cmd 可检查配置。注册需要你确认，不覆盖已有同名项。其他客户端按说明设置 stdio。
3. 在客户端中请求“用 python-lite 打开工作区，写一个求平均值的脚本，等我确认运行后，保存代码和结果合图”。
4. 核对浏览器中的代码，自己决定是否允许这一次执行。截图保存在本目录的 AI-Captures 中。

只想手工操作时，双击 Start-Python.cmd 运行本机版，或打开 Python-Demo.html 使用离线版。三种入口不共享草稿。若只看到 12 或 28 个工具，请按 AI 指南检查注册路径和客户端会话。

[操作教程](../docs/GUIDE.md) · [安全与隐私](../SECURITY.md) · [第三方许可](../THIRD_PARTY_NOTICES.md)

## English

Extract the archive to a permanent writable folder. You need Python 3.9+ and a client with local stdio MCP support. See the [MCP setup guide](../README-AI.en.md). With the Codex CLI available, run `Start-AI.cmd` to check registration. Ask the client to open a workspace with `python-lite`. Inspect every script before approving an execution request. Open the HTML for offline use or `Start-Python.cmd` for manual local execution.

[User guide](../docs/GUIDE.en.md) · [Workspaces](../docs/IDE.en.md) · [CentOS](../docs/CENTOS.en.md) · [Editions](../docs/EDITIONS.en.md) · [Privacy](../SECURITY.en.md) · [Notices](../THIRD_PARTY_NOTICES.en.md)
