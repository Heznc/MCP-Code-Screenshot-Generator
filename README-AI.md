# PyDesk Snap · 本地 MCP 使用说明

## 第一次使用

还没配置时，请先看下方的 [安装和迁移](#安装和迁移)。服务注册名沿用 python-lite，以便兼容已有工具调用。

在已配置的 Codex 中新开对话。若看不到工具，退出并重新打开 Codex。试着发送这句话。

> 用 python-lite 打开工作区，在 main.py 里写一个 Student 类，创建一个学生并打印介绍。申请真实运行，等我在浏览器确认。运行成功后用 capture 保存代码和结果合图，并把图片路径告诉我。

首次调用工具时才打开默认浏览器。浏览器顶部显示“AI · 已连接”。不需要自己开 Start-Python.cmd 或直接双击 .py。建议使用桌面版 Chrome 或 Edge。

1. 在浏览器审批框里检查所有文件，选择“允许本次运行”或“拒绝”。每次都需确认，等待 120 秒会取消。运行本身另有 120 秒和 256 KB 输出上限。
2. 程序等待 input() 时，可以手动输入，也可以让 AI 调用 send_input。不要在此输入密码、验证码或其他敏感内容。
3. AI 截图自动保存在服务脚本旁边的 AI-Captures 目录。点页面相机按钮则保存至浏览器的下载目录。
4. 关闭窗口前，切换到要保留的文件，按 Ctrl + S 导出。AI 工作区按标签页临时保存，普通版原有草稿不会自动同步。关闭 MCP 客户端会结束服务。保持 AI 标签页开启，可避免临时工作区丢失。

这是给已有 AI 客户端使用的工具服务，不包含模型或聊天界面，无需把 API 密钥填进本项目。AI 客户端仍可能将代码、工具返回结果和请求的预览图片发送给模型提供商。只在可信客户端中使用。工具可以读取当前 AI 临时工作区，改变其中的内容，并向运行中的程序提供输入。运行器没有系统级沙箱，代码可能读写本机文件或联网。不要授权自己不理解的代码，也不要让 AI 代点批准。截图中可能包含本机路径，发布前请检查。请勿分享本地启动地址。

## 安装和迁移

Windows 需要 Python 3.9 或更高版本，只用标准库。请把压缩包完整解压到稳定且可写的目录。不要从压缩包预览窗口启动。

- Codex CLI 已在 PATH 中时，双击 Start-AI.cmd 可检查并注册 python-lite。已经注册的同名项不会被覆盖。它只配置 MCP，不直接启动编辑器。
- 检查当前路径可在 PowerShell 执行 `codex mcp get python-lite`。
- 删除注册可执行 `codex mcp remove python-lite`。如果需要换目录，请先确认旧服务属于本项目，再移除注册，在新目录运行 Start-AI.cmd 并重新打开 Codex。删除注册不会删除代码或截图。
- 普通模式仍可双击 Start-Python.cmd。直接打开 Python-Demo.html 是离线演示模式，没有 AI 桥接。

其他支持本地 stdio 的客户端可以参考下列配置。将示例路径改成实际的绝对路径。如果没有 py.exe，使用 Python 解释器完整路径，并移除 -3 参数。

    {
      "mcpServers": {
        "python-lite": {
          "command": "py.exe",
          "args": ["-3", "-I", "D:/PyDeskSnap/python_lite_mcp.py"]
        }
      }
    }

## 12 个工具

| 工具 | 用途 |
| --- | --- |
| open_workspace | 打开独立 AI 标签页，首次使用自动创建空白 main.py |
| list_files | 当前文件列表、活动文件及运行状态 |
| create_file | 传 name 和可选 code，新建并选中，禁止覆盖 |
| switch_file | 传 name 切换文件 |
| get_code | 读取可选 name 对应的代码和 revision |
| set_code | 传 name、code 和 revision，非空文件先调用 get_code |
| run_code | 申请运行当前文件，返回 pending_approval，等待本人确认 |
| get_output | 读取输出和退出码。可传 wait_ms 等待新输出，最多 8000 毫秒 |
| send_input | 传 text 向程序发送一行输入 |
| stop_run | 取消待确认申请或中止当前程序 |
| set_mock_output | 传 text 和可选 exit_code 设置带标记的模拟输出，不执行代码 |
| capture | 保存代码、输出、合图、整窗图或分图，返回绝对路径 |

capture 的 kind 可选 code、out、both、whole、pair，默认 both。scale 可选 1 或 2，默认 1。超长图可自动降至 1 倍或分页。分图或分页为 ZIP，其他为 PNG。preview 默认关闭，开启后不超过 1.5 MB 的单张 PNG 还会随工具结果发给客户端。单次截图传输上限 32 MB。截图不会自动运行代码。

get_output 的 kind 为 simulated 时属于演示内容。真实结果应核对 kind 为 local、phase 为 finished、stale 为 false，并查看 exit_code。运行后如果修改了文件，请重新申请运行再截图。
