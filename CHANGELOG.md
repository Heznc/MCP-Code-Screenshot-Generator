# 更新记录

**简体中文** · [English](CHANGELOG.en.md)

## v1.4.0 · 正式版

- 发布离线版、本机运行版和 AI 协作版。三个 ZIP 和解压目录统一使用 `MCP-Code-Screenshot-Generator` 前缀，已有的 `python-lite` 配置仍可使用。

## v1.4.0-preview.1 · 公开预览

- 中英文说明、操作教程、MCP 接入和三版下载指引。公开版使用 Canvas 渐变背景。

- 新增 WebStorm、HBuilderX、PhpStorm、GoLand、RustRover、CLion、Android Studio、Visual Studio 2022、RStudio、MATLAB、ZeroBrane Studio。
- 新增 CMD、Windows Terminal 的记录编辑、自定义提示符和截图。支持多标签切换和 MCP 操作。
- 新增 13 种语法高亮，支持 31 种文件后缀。工作区菜单按用途分为四组。

## v1.3.0-preview.1 · 本地预览

- 新增 Visual C++ 6.0、Sublime Text、Jupyter Notebook、Navicat 的模拟界面和截图。
- 替换 VS Code 和 Dev-C++ 图标。三个发行包使用相同的离线资源。
- 在现有 31 个 MCP 工具中扩展工作区、模拟编译日志、单元格、SQL 结果和导出支持。

## v1.2.0-preview.1 · 本地预览

- 左上角菜单新增 VS Code、IntelliJ IDEA、Eclipse、Code::Blocks 和 Dev-C++。
- 五个独立编辑区共用 CodeMirror，支持文件导入、语法高亮、折叠、项目树、控制台和截图。
- MCP 增加 ide_state、ide_edit、ide_view，扩展 switch_workspace、capture、export_text。
- 原有 Python 执行确认和 CentOS 模拟终端保持独立。

## v1.1.0-preview.5 · 本地预览

- MCP 从 12 个工具扩展到 28 个。保留原有名称和本机执行确认流程。
- 增加 Python 项目设置、批量导入、选区编辑、查找、面板布局和项目 ZIP。
- 接入 CentOS 模拟命令、虚拟文件、Vim、自定义记录、窗口布局和两种截图。
- 导出文本和项目到 AI-Exports。重置按工作区分别进行，保护另一个工作区。

## v1.1.0-preview.4 · 本地预览

适配高分屏和浏览器缩放，按设备像素绘制终端。窗口标题、菜单和状态栏不再使用截图文字。

点原有软件图标打开工作区菜单。VM 画布随页面缩放，文件、编辑、查看和虚拟机菜单提供原工具栏功能。支持当前布局和标准布局截图。

将桌面背景压缩为 AVIF，界面素材采用无损 WebP，增加渐变背景回退。新增可切换的 [CentOS 7 模拟终端](docs/CENTOS.md)。

## v1.0.0 · 首次公开发布包

- 统一命名为 PyDesk Snap，提供深色工作台和示例数据。
- 支持拖放或多选导入 UTF-8 Python 文件。同名替换前询问，编辑副本不会改动磁盘原件。
- 添加工作区草稿清理入口，方便临时电脑使用。
- 支持长截图、代码和输出合图、单独导出、分图 ZIP 与整窗截图。模拟输出保留标识，真实输出在源码发生变化后需重新运行。
- Local 增加本机执行、交互输入和停止。AI 包含独立临时工作区、12 个 MCP 工具及每次运行前确认。
- 提供离线构建脚本、基础测试、第三方声明和版本校验清单。

[三个包怎么选](docs/EDITIONS.md) · [当前发布说明](docs/RELEASE-NOTES-v1.4.0.md) · [首次发布说明](docs/RELEASE-NOTES-v1.0.0.md)
