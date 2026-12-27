![MCP 代码截图生成器 · AI 写代码，MCP 排版，导出模拟截图](docs/images/cover-zh.png)

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a>　｜　
  <a href="https://github.com/Heznc/MCP-Code-Screenshot-Generator/releases/download/v1.4.0/MCP-Code-Screenshot-Generator-v1.4.0-AI.zip"><strong>下载 AI 版 ↓</strong></a> · <a href="README-AI.md">接入 MCP</a> · <a href="https://github.com/Heznc/MCP-Code-Screenshot-Generator/releases/tag/v1.4.0">全部版本与校验值</a>
</p>

**MCP 代码截图生成器**（MCP Code Screenshot Generator，原 PyDesk Snap）让 AI 在写完代码后，直接调用本地 MCP 服务，把源码和模拟输出排成一张 PNG。做教程、写技术博客或准备课堂演示时，描述想展示的例子就行。已有代码也可以拖进浏览器，离线生成截图，无需安装大型 IDE。

**31 个 MCP 工具**　·　**24 个工作区**　·　**20 种语法高亮**　·　**31 种文件后缀**　·　[![v1.4.0](https://img.shields.io/badge/release-v1.4.0-238636)](https://github.com/Heznc/MCP-Code-Screenshot-Generator/releases/tag/v1.4.0)

## 让 AI 写代码，再生成一张图

解压 **AI 版**，准备好 Python 3.9+。Windows 上已安装 Codex CLI 的用户可以双击 `Start-AI.cmd`，确认路径后注册 `python-lite`。其他支持本地 stdio 的客户端可参考 [MCP 配置示例](README-AI.md)。在新对话里试试这句话。

> 用 python-lite 打开 Python 工作区。自己写一个 scores.py，求 86、92、78、96 的平均分，打印英文 Average 和一位小数。不要运行程序。推算预期结果，用 set_mock_output 填入模拟输出，再用 capture 把代码和结果合成一张 2 倍 PNG，返回图片路径。

<p align="center">
  <img src="docs/images/mcp-example.png" width="550" alt="通过 MCP 导出的代码与模拟输出合图，四个分数的平均值为 88.0，右下角标注模拟输出">
</p>

上图由项目的 MCP 服务导出。AI 客户端负责写代码和推算结果，`python-lite` 负责排版和保存。右下角的 **模拟输出** 表示这段程序没有执行。

<details>
<summary>查看这张图的 MCP 调用顺序和参数</summary>

| 工具 | 传入内容 |
| --- | --- |
| `open_workspace` | 打开临时工作区，首次使用默认进入 Python |
| `create_file` | 文件名 `scores.py`，`code` 传入 AI 写好的源码 |
| `configure_python` | `{"project":"ScoreLab","font":18,"dir":"D:\\Demo","exe":"python"}` |
| `set_mock_output` | `{"text":"Average: 88.0","exit_code":0}` |
| `capture` | `{"kind":"both","scale":2}`，图片保存在服务目录下的 `AI-Captures/` |

需要验证结果时，可请 AI 调用 `run_code`，在浏览器中亲自确认后再导出本机运行图。

</details>

## 手动截图，离线也能用

[使用教程](docs/GUIDE.md) · [界面与文件格式](docs/IDE.md) · [CentOS 7](docs/CENTOS.md) · [版本对照](docs/EDITIONS.md) · [更新记录](CHANGELOG.md)

1. 解压后双击 `Python-Demo.html`，推荐使用桌面版 Chrome 或 Edge。
2. 点左上角软件图标，选择 **WebStorm**。在左侧点 `index.html` 或 `style.css`，可以直接修改示例。
3. 点顶部相机，选 **完整 IDE 界面**。浏览器会下载一张包含项目树、代码和模拟输出的图片。

![左上角工作区菜单，分为通用与终端、Web 与后端、桌面与移动、数据与经典工具四组](docs/images/workspaces-1.4.png)

## 选哪个版本

从 v1.4.0 起，发行包使用 `MCP-Code-Screenshot-Generator` 文件名前缀。已配置的 `python-lite` 服务可以继续使用。

| 你要做什么 | 下载 ZIP | 从哪里开始 |
| --- | --- | --- |
| 在机房或临时电脑上编辑、配图 | [**Offline**](https://github.com/Heznc/MCP-Code-Screenshot-Generator/releases/download/v1.4.0/MCP-Code-Screenshot-Generator-v1.4.0-Offline.zip) | 双击 `Python-Demo.html`，可断网使用 |
| 运行 Python，输入数据，检查结果 | [**Local**](https://github.com/Heznc/MCP-Code-Screenshot-Generator/releases/download/v1.4.0/MCP-Code-Screenshot-Generator-v1.4.0-Local.zip) | 在装有 Python 3.9+ 的 Windows 电脑上双击 `Start-Python.cmd` |
| 让 AI 操作同一个临时工作区 | [**AI**](https://github.com/Heznc/MCP-Code-Screenshot-Generator/releases/download/v1.4.0/MCP-Code-Screenshot-Generator-v1.4.0-AI.zip) | 先[注册本地 MCP 服务](README-AI.md)，再让客户端调用 `open_workspace` |

三个包的界面相同。AI 包含 Local 的功能。直接打开任意包里的 HTML 都是离线模式。下载源码包后，也可以直接使用根目录下的入口。

## 常见用法

- **换一台电脑继续写。** 在常用 IDE 中把文件保存成 UTF-8，带到另一台电脑后拖入对应工作区。编辑只修改浏览器中的副本，用 `Ctrl+S` 下载新文件。
- **长代码一次截全。** 选择代码与结果合图、单图、分图 ZIP 或整个编辑界面。支持 1× 和 2×，超长内容可分页。
- **整理课堂演示。** 在 Jupyter Notebook 编辑单元格，在 Navicat 粘贴结果表格，或用 CMD、Windows Terminal、CentOS 7 展示终端记录。
- **批量制作教程配图。** AI 版允许客户端切换工作区、修改文本、调整面板、导出图片和源码。每次请求真实运行 Python 都由本人确认。

## 哪些结果来自实际运行

**只有通过 Local 或 AI 启动的 Python 主工作区可以执行本机 Python。** 其他界面用于编辑和模拟展示，不包含编译器、Jupyter 内核、数据库或虚拟机。即使文件名是 `main.py`，在 VS Code 等演示界面按 F5 也只会预览已填写的结果。

需要真实运行记录时，请检查 **本机运行** 标识和退出码。以下是自带示例在本机版中的界面。

![本机 Python 双文件示例，输入四个分数后显示平均分和及格人数](docs/images/local.png)

## 开发与许可

在包含 `build.py` 的项目根目录执行以下命令即可重新构建 HTML、三个 ZIP 和校验清单。

```powershell
py -3 build.py
py -3 -m unittest discover -s tests -v
```

界面源码在 `src/`，编辑器使用 CodeMirror 5.65.20。项目自有代码采用 [MIT 许可](LICENSE)。第三方图标与商标的来源见[第三方清单](THIRD_PARTY_NOTICES.md)。本项目独立开发，与所展示软件的厂商无隶属关系。

[安全与隐私](SECURITY.md) · [版本对照](docs/EDITIONS.md) · [构建与发布](docs/RELEASE.md)
