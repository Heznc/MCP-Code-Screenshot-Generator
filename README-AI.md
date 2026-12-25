# PyDesk Snap 1.4 · AI 协作指南

**简体中文** · [English](README-AI.en.md)

AI 版通过本地 MCP 服务 `python-lite` 让你和 AI 操作同一个临时工作区。当前版本提供 **31 个工具，覆盖 24 个工作区**。AI 客户端负责提供模型，PyDesk Snap 负责编辑、截图、导出和申请运行 Python。

**已经配置过？** 先试一次下面的连接检查。普通离线页和 `Start-Python.cmd` 打开的页面各自保留草稿，AI 无法接管它们。不要把本地启动地址发给别人。

## 连接检查

在客户端新开对话，发送这句话。

> 用 python-lite 打开工作区。先读取工作区信息，再切到 Navicat，告诉我当前文件名和语言。不要修改内容或执行程序。

首次使用时默认浏览器会打开临时页。在 Python 主界面可以看到 **AI · 已连接**。如果是全新草稿，切到 Navicat 后应读到 `学生成绩.sql` 和 `SQL`。再试以下请求，确认导出功能也能使用。

> 保留当前内容，截取 2 倍完整界面，再把 SQL 源码单独保存。返回两个文件的路径。

| 输出方式 | 保存位置 |
| --- | --- |
| AI 调用 `capture` | 服务脚本同目录下的 `AI-Captures/` |
| AI 调用 `export_text` | 服务脚本同目录下的 `AI-Exports/` |
| 自己点相机或按 `Ctrl+S` | 浏览器的下载目录 |

## 首次配置

1. 完整解压 **AI** 包到一个固定、可写的文件夹。确认同一层有 `Python-Demo.html`、`local_runner.py` 和 `python_lite_mcp.py`。需要本机 Python 3.9+。
2. Windows 上若已安装 Codex CLI，双击 `Start-AI.cmd`。检查显示的路径，确认后按 `Y`。脚本会注册服务，已有同名配置时只显示现有路径。
3. 注册完成后，新开对话，做上面的连接检查。注册脚本只负责配置，首次使用工具时才会打开工作区。

其他支持本地 stdio 的客户端可以参考下列配置。请把路径替换成实际脚本绝对路径。没有 `py.exe` 时，把 `command` 改成 Python 解释器的完整路径，并移除 `-3` 参数。

```json
{
  "mcpServers": {
    "python-lite": {
      "command": "py.exe",
      "args": ["-3", "-I", "D:/PyDeskSnap/python_lite_mcp.py"]
    }
  }
}
```

## 只显示 12 或 28 个工具怎么办

服务注册成功和当前对话加载了哪些工具，可以分别检查。请在 PowerShell 中查看实际注册路径。

```powershell
codex.exe mcp get python-lite
```

- **路径指向 1.4 的 AI 目录，但缺少 `switch_workspace` 或 `ide_state`。** 先导出 AI 临时页里的草稿，完全退出并重新打开 Codex，然后新建对话重试。只刷新 HTML 不会刷新客户端的工具列表。
- **路径仍指向旧目录。** 先确认旧项属于本项目，并保存它的配置信息。确定要迁移时再运行 `codex.exe mcp remove python-lite`，随后从新目录运行 `Start-AI.cmd`。这条命令移除的是注册项，代码和导出文件会保留。
- **页面能打开，AI 却看不到刚编辑的内容。** 检查是否打开了独立 AI 页面。先把旧页面里的文件另存，再在 AI 页导入。双击任意版本的 HTML 都只会打开离线页。
- **提示版本冲突。** 可能有人在同一标签页里改过内容。重新读取当前文本和 `revision`，核对变化后再写入。

## 三个可以直接试的任务

### 操作 Windows Terminal

> 切到 Windows Terminal，新建 Bash 标签。录入我粘贴的命令和输出，保存仅内容图、整窗图和一份文本记录。不要调用系统命令。

### 处理笔记本

> 切到 Jupyter Notebook。读取当前单元格列表，在第一格下面增加一格，写入 2 + 3，把 5 作为模拟输出。导出整本截图和包含 .ipynb 的项目 ZIP。

### 申请本机运行

> 切回 Python。先读取 main.py，写一个接收一行数字并求和的程序。申请运行，等我在浏览器确认后再输入 2 3 5。检查退出码和输出是否为 10，成功后保存合图。

每次申请运行，都要由本人检查全部脚本并在浏览器中允许或拒绝。等待确认和程序执行各有 120 秒时限。运行器没有系统级沙箱，程序可以使用本机权限。只运行可信代码，不要把密码、验证码或密钥作为输入。

## 工作区和工具如何对应

| 工作区 | 标识 | 先读什么 | 修改内容 |
| --- | --- | --- | --- |
| Python 主工作区 | `python` | `get_code` | `set_code`、`python_edit` |
| CentOS 7 | `centos` | `get_terminal` | `terminal_command`、`terminal_edit` |
| Windows CMD / Terminal | `cmd`、`terminal` | `ide_state` | `ide_edit`、`ide_view` |
| 其他 20 个编辑器 | 见下表 | `ide_state` | `ide_edit`、`ide_view` |

| 界面 | `switch_workspace` 的 `workspace` 参数，按左栏顺序 |
| --- | --- |
| VS Code、Sublime Text、IntelliJ IDEA、Eclipse | `vscode`、`sublime`、`idea`、`eclipse` |
| WebStorm、HBuilderX、PhpStorm、GoLand、RustRover | `webstorm`、`hbuilderx`、`phpstorm`、`goland`、`rustrover` |
| Android Studio、Visual Studio 2022、CLion、ZeroBrane Studio | `androidstudio`、`visualstudio`、`clion`、`zerobrane` |
| RStudio、MATLAB、Jupyter Notebook、Navicat | `rstudio`、`matlab`、`jupyter`、`navicat` |
| Code::Blocks、Dev-C++、Visual C++ 6.0 | `codeblocks`、`devcpp`、`vc6` |

**Windows Terminal 与 CentOS 的参数容易混淆。** `workspace="terminal"` 指 Windows Terminal。截图时用 `kind="whole"` 截整窗，`kind="code"` 截内容。`kind="terminal"` 和 `kind="vm"` 专供 CentOS。

## 编辑器调用顺序

1. 用 switch_workspace 选择上表中的工作区。
2. ide_state 获取文件、源码、输出、面板和 revision。读取其他工作区时可选传 ide。
3. ide_edit 的 action 选 update，传回 revision，并按需传 code、output、exit_code、project、filename、dir、command、font 或 start。create、select 和 close 可用于多文件，close 关闭标签并保留草稿。只有用户明确要求时才使用 reset 并附 confirm=true 和 revision。
4. ide_view 可调整 tree、run、outline、sidebar、bottom、scale、line、query 和 tab。可选面板名称见 ide_state 的 panels 字段。
5. capture 导出 whole、both、code、out 或 pair。export_text 导出 code、output 或 project。默认使用当前编辑器，也可显式传 ide。

### 新工作区操作

- 使用 ide_state 的 language 检查文件识别结果。WebStorm 或 HBuilderX 初始有两个文件。先用 ide_edit 的 select 选择 style.css，再用 update 和 revision 编辑。源代码与输出保持为纯文本。
- Windows 命令提示符使用 cmd，Windows Terminal 使用 terminal。用 ide_edit 的 update 和 revision 修改 code（整段记录）、command（提示符）、project（标题）、font（字号）。也可写入 output，该值会跟在 code 后。用 ide_view 的 tab 在 powershell、bash、cmd 间切换。多标签的 create 支持 profile 参数。capture 的 whole 生成整窗图，code 生成仅内容图。export_text 的 code 保存文本。CentOS 7 的 terminal_command 和 capture 的 terminal、vm 仍只用于虚拟机。
- 例如“用 Windows Terminal 新建 Bash 标签，录入我提供的终端文本，保存 2 倍整窗图和文本记录。”

- vc6 模拟 Visual C++ 6.0。用 ide_edit 传 build_log 和 output，分别设置编译日志和运行结果。用 ide_view 设 tab 为 Build 或 Run，随后 capture 或 export_text 的 output 会使用该面板。
- sublime 使用通用文件操作。tab 可选 Build Output。
- jupyter 将各单元格视作独立文件，cells 提供文件名、类型和序号，cell_index 从 0 开始。用 select 加 filename 定位，用 create 在下方增加单元格。通过 update 设 code、output、cell_type（code 或 markdown）和 count。move_up、move_down、duplicate 和 remove 操作都要带当前 revision，删除还要 confirm=true。通过 export_text 的 project 导出含 .ipynb 的 ZIP。截图涵盖整本笔记。
- navicat 用 code 填写 SQL，output 填带列名的制表符分隔文本。用 ide_view 切换到“结果 1”“信息”或“文本”。不调用数据库。

## 31 个工具

| 工具 | 用途 |
| --- | --- |
| ide_state | 查看 IDE 的文件、源码、结果、布局与版本 |
| ide_edit | 编辑或切换文件、修改设置、重置独立草稿 |
| ide_view | 改变面板和截图倍率，查找及跳转 |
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
| capture | 按工作区导出 PNG 或 ZIP，返回本机路径 |
| get_workspace | 当前工作区、文件设置、布局、选区、版本号。help=true 读取页面帮助 |
| switch_workspace | 传入上表中的工作区标识。fullscreen=true 显示进入全屏按钮，由本人点一下，false 退出 |
| configure_python | 项目名、展示目录、展示解释器、文件改名、字号、行号、输出颜色、退出码和截图倍率 |
| python_view | 项目栏、运行栏、尺寸、换行、查找、定位、选区、符号表、关闭标签、切换或清空输出 |
| python_edit | 替换选区或指定范围，支持 undo 和 redo。需当前文件 revision |
| import_python | 按内容批量导入 files 数组，每项含 name、code。已有文件须带 revision，替换会清空该文件模拟结果 |
| export_text | kind 选 code、output、project、terminal、file，导出源码、输出、项目 ZIP、当前终端文本或虚拟文件 |
| get_terminal | 显示终端，读取文本、当前编辑内容、提示符、历史、位置、选区和虚拟文件名 |
| configure_terminal | 用户名、主机名、目录、文件名、字号和 day 或 night 配色 |
| terminal_window | 移动、缩放、隐藏、最大化、恢复、复位。zoom 选 follow、ratio、one。设置截图布局和倍率 |
| terminal_command | 提交一条模拟命令。省略 command 提交当前输入。help 显示内置命令 |
| terminal_edit | mode 选 shell、vim 或 free。支持替换、追加、插入、清空。shell 编辑待输入命令，free 编辑整段记录 |
| terminal_vim | open、i、I、a、A、o、Escape、h、j、k、l、G、x、:w、:wq、:x、:q、:q! |
| terminal_file | 在当前模拟目录中 list、read、write 或 open 虚拟文件，文件名传 filename |
| terminal_view | 查找、选区、滚动、回看命令历史 |
| reset_workspace | 仅在用户明确要求后清空指定区域。需 workspace、confirm=true 和对应 revision |

capture 的 kind 可选 code、out、both、whole、pair，默认 both。CentOS 使用 terminal 截终端或 vm 截整张桌面，layout 选 standard（1284 × 883）或 live（当前布局）。scale 可选 1 或 2，省略时跟随对应页面的倍率。超长图可自动降至 1 倍或分页。分图或分页为 ZIP，其他为 PNG。preview 默认关闭，开启后不超过 1.5 MB 的单张 PNG 还会随工具结果发给客户端。单次截图传输上限 32 MB。截图不会自动运行代码。

get_output 的 kind 为 simulated 时属于演示内容。真实结果应核对 kind 为 local、phase 为 finished、stale 为 false，并查看 exit_code。运行后如果修改了文件，请重新申请运行再截图。


## 调用顺序与数据范围

- 改 Python 文件前用 get_code 取 revision。清空控制台或重置 Python 时，把 get_workspace 返回的 workspace_revision 作为 revision 传入。终端写入前使用 get_terminal 返回的 revision，内容变化后重新读取，避免覆盖手动修改。
- 选区 from 和 to 按 UTF-16 从 0 计数，包含起点，排除终点。Python 的 line 使用界面显示的行号。窗口位置使用逻辑像素，终端滚动位置按折行后的行数计算。
- 导入时提供文本内容，导出到服务目录下的 AI-Exports，每次使用独立子目录。Python 项目 ZIP 仅含 .py 文件。通用编辑器的项目 ZIP 包含当前工作区的源文件，Jupyter 导出的是笔记本。系统剪贴板、任意磁盘目录和其他浏览器标签页没有开放给这组工具。需要输入外部内容时可以粘贴，或在 AI 页面手动选择文件。
- CentOS 展示为模拟终端。gcc、python 等不会执行程序。终端截图和虚拟桌面截图保留模拟标识。Python 真实运行仍需本人逐次检查并确认。进入浏览器全屏需要本人点击，终端最大化可由 AI 直接操作。
