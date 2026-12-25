# PyDesk Snap

**简体中文** · [English](README.en.md)

**把已有的代码、输出和终端记录整理成清晰的截图。** 在临时电脑上，用浏览器打开一个 HTML 文件就能开始编辑。要验证 Python 程序，再用本机解释器运行。

`v1.4.0-preview.1` · 24 个工作区 · 20 种语法高亮 · 31 种文件后缀 · 31 个 MCP 工具

[快速上手](docs/GUIDE.md) · [界面与文件格式](docs/IDE.md) · [CentOS 7](docs/CENTOS.md) · [AI 接入](README-AI.md) · [本版更新](CHANGELOG.md)

## 第一次用，先导出一张图

[下载 v1.4.0-preview.1](https://github.com/Heznc/PyDeskSnap/releases/tag/v1.4.0-preview.1) · [选版本](docs/EDITIONS.md) · [查看本版变化](docs/RELEASE-NOTES-v1.4.0-preview.1.md)

1. 解压后双击 `Python-Demo.html`，推荐使用桌面版 Chrome 或 Edge。
2. 点左上角软件图标，选择 **WebStorm**。在左侧点 `index.html` 或 `style.css`，可以直接修改示例。
3. 点顶部相机，选 **完整 IDE 界面**。浏览器会下载一张包含项目树、代码和模拟输出的图片。

![左上角工作区菜单，分为通用与终端、Web 与后端、桌面与移动、数据与经典工具四组](docs/images/workspaces-1.4.png)

## 选哪个版本

| 你要做什么 | 解压哪个包 | 从哪里开始 |
| --- | --- | --- |
| 在机房或临时电脑上编辑、配图 | **Offline** | 双击 `Python-Demo.html`，可断网使用 |
| 运行 Python，输入数据，检查结果 | **Local** | 在装有 Python 3.9+ 的 Windows 电脑上双击 `Start-Python.cmd` |
| 让 AI 操作同一个临时工作区 | **AI** | 先[注册本地 MCP 服务](README-AI.md)，再让客户端调用 `open_workspace` |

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
