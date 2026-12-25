# PyDesk Snap 1.4 · 20 种编辑器与两种 Windows 终端

**简体中文** · [English](IDE.en.md)

打开 Python-Demo.html，点左上角软件图标切换。首次打开有可改写的示例。各工作区单独保存草稿。具体外观会随系统、版本、主题和插件变化。

| 工作区 | 初始文件 | 布局参考 |
| --- | --- | --- |
| VS Code | main.py | 深色编辑器、活动栏、资源管理器、缩略图、集成终端 |
| IntelliJ IDEA | Main.java | 新版深色工具窗口、Project、Java 编辑器、Run 面板 |
| Eclipse | Main.java | 浅色 Java 透视图、Package Explorer、Outline、Console |
| Code::Blocks | main.cpp | Windows 经典工具栏、Management、Sources、Logs & others |
| Dev-C++ | main.cpp | 5.11 中文经典风格、编译器栏、项目和底部标签 |
| Visual C++ 6.0 | main.cpp | 蓝色标题栏、Win32 Debug、Workspace 和 Build |
| Sublime Text | main.py | 深色编辑区、文件夹、代码缩略图、Build Output |
| Jupyter Notebook | ScoreLab.ipynb | 经典 Notebook 工具栏、代码和 Markdown 单元格、文本输出 |
| Navicat | 学生成绩.sql | 中文查询窗口、连接树、SQL 高亮和结果表格 |
| WebStorm | index.html | 深色 Project、HTML 和 CSS、Terminal |
| HBuilderX | index.html | 绿柔风格、项目管理器、中文控制台 |
| PhpStorm | index.php | PHP 项目树、运行面板 |
| GoLand | main.go | Go 代码、运行命令和控制台 |
| RustRover | main.rs | src 源文件、Cargo 日志 |
| CLion | main.cpp | C++ 项目、调试构建目录 |
| Android Studio | MainActivity.kt | Android 项目结构、Kotlin、Build |
| Visual Studio 2022 | Program.cs | 深色 C# 编辑器、右侧解决方案资源管理器 |
| RStudio | scores.R | 四窗格、环境、文件和控制台 |
| MATLAB | scores.m | 功能区、当前文件夹、命令窗口、工作区 |
| ZeroBrane Studio | main.lua | Lua 项目及底部输出 |
| 命令提示符 | cmd1.txt | 经典 CMD 黑底窗口 |
| Windows Terminal | powershell1.txt | 深色标签页、PowerShell、CMD 和 Bash |

## 两种 Windows 终端

点击左上角图标，在“通用与终端”选 CMD 或 Windows Terminal。直接粘贴已有记录或逐行编写。右上角齿轮修改当前标题、提示符和字号。相机可导出整窗或仅内容，支持 1 倍和 2 倍。Ctrl+O 导入 UTF-8 记录，Ctrl+S 将当前记录下载成 .txt。

- 在最后一个提示符后按 Enter 可模拟 echo、pwd、cd（无参数）、whoami 和 cls / clear。其他输入只换行，结果由你填写。Shift+Enter 插入换行，Ctrl+Enter 添加新提示符。
- Windows Terminal 用 + 新建同类标签，用下拉按钮选择 PowerShell、CMD 或 Bash。关闭的标签可以在菜单重新打开。CMD 为单窗口模式。
- 这里不会启动系统进程。模拟终端无法访问电脑上的命令、文件或环境变量。RStudio 与 MATLAB 侧栏展示源码中的赋值表达式，不计算数值。

## 文件识别

通用文件编辑区按后缀选择语法高亮，大小写均可。WebStorm、HBuilderX 默认带 index.html 和 style.css，点左侧文件即可切换。HTML、JavaScript 和 PHP 只作为源码显示。

| 语言或语法 | 文件后缀 |
| --- | --- |
| Python、Java、C | .py、.java、.c |
| C++ | .cpp、.cc、.cxx、.h、.hpp |
| JavaScript、TypeScript、SQL | .js、.ts、.sql |
| HTML、CSS、PHP | .html、.htm、.css、.php |
| C#、Go、Rust | .cs、.go、.rs |
| Shell、PowerShell、Batch | .sh、.bash、.ps1、.bat、.cmd |
| R、MATLAB、Kotlin、Lua | .r、.m、.kt、.kts、.lua |

共 20 种语法，另有 .txt 和 .md 纯文本及 Jupyter 专用 .ipynb，共 31 种后缀。MATLAB 使用 Octave 兼容规则，批处理只覆盖常用关键字。Python 主界面仅接受 .py，Jupyter 代码单元格按 Python 处理。

## 快速试用

- **Visual C++ 6.0** 用 F7 切换到 Build，直接改写编译日志。按 F5 切换到黑底 Run 修改模拟程序输出。截图前先选择这两个面板之一。左侧 FileView 打开文件，ClassView 切换符号大纲。
- **Sublime Text** 可以从左侧打开文件，点右侧缩略图定位代码。Ctrl+B 或 F5 显示模拟 Build Output。
- **Jupyter Notebook** 点加号插入单元格，使用箭头移动。用下拉框选择 Code 或 Markdown 源文本。铅笔按钮编辑当前格的纯文本输出。Shift+Enter 预览并跳到下一格。齿轮可改名称和执行序号。Ctrl+O 导入单个 nbformat 4 的 .ipynb，确认后会替换笔记本草稿。Ctrl+S 下载整本。支持 1 至 100 格，保留代码、Markdown 源文本和纯文本结果，忽略富媒体、附件和扩展元数据。请保留原件。
- **Navicat** 在 SQL 区编辑查询，切到下方“文本”粘贴表格，首行填列名，推荐用制表符分列。可用简单英文逗号分列，不解析 CSV 引号转义。点“结果 1”后直接改列名和单元格。表格最多 1000 条数据、80 列、15 万字符，超过限制按文本显示。连接和库名可在齿轮设置里调整。

## 通用编辑器操作

- 从菜单导入源码，也可把 UTF-8 文件拖到窗口。一次最多 2 MiB，支持上表后缀。请把重要文件另存一份。
- Ctrl+O 导入，Ctrl+S 下载源码，Ctrl+F 查找，Ctrl+B 切换项目树（Sublime Text 除外），Ctrl+J 切换控制台。点行号旁的标记折叠代码，导出时会展开。
- 点右下角齿轮或双击当前标签，调整项目、文件名、展示路径、显示命令、字号、起始行号、退出码和输出。拖动分隔条调整面板大小。
- 直接在底部编辑模拟输出。F5 或绿色运行键显示预设内容。Code::Blocks 和 Dev-C++ 的程序结果集中在底部，方便和源码一起截图。
- 点顶部相机选完整界面、代码、结果、合图或分图 ZIP，支持原尺寸与 2×。长代码会展开，超长图自动分页。整窗图会展示结果栏，保留模拟输出标识。
- 离线版文件地址末尾可加 #vscode、#idea、#eclipse、#codeblocks、#devcpp、#vc6、#sublime、#jupyter、#navicat、#webstorm、#hbuilderx、#phpstorm、#goland、#rustrover、#clion、#androidstudio、#visualstudio、#rstudio、#matlab、#zerobrane、#cmd、#terminal、#python 或 #centos 直接打开目标界面。AI、本机服务入口仍按原方式启动。

## 运行范围

新工作区只模拟界面和输出。没有连接 VC6 编译器、Notebook 内核或真实数据库。

菜单提供本工具实际支持的编辑和导出功能。没有打包完整 IDE、编译器、JDK 或调试器。请在实际开发环境核验运行结果。原 Python 工作区在 Local 和 AI 版可运行本机 Python，AI 发起时仍需本人逐次确认。

## 界面参考

- [WebStorm](https://www.jetbrains.com/help/webstorm/guided-tour-around-the-user-interface.html)、[PhpStorm](https://www.jetbrains.com/help/phpstorm/guided-tour-around-the-user-interface.html)、[GoLand](https://www.jetbrains.com/help/go/guided-tour-around-the-user-interface.html)、[RustRover](https://www.jetbrains.com/help/rust/guided-tour-around-the-user-interface.html)、[CLion](https://www.jetbrains.com/help/clion/guided-tour-around-the-user-interface.html)
- [HBuilderX 主题](https://ask.dcloud.net.cn/article/id-35776__page-6)、[界面示例](https://blog.csdn.net/qq_56376552/article/details/139287689)
- [Android Studio](https://developer.android.com/studio/intro/user-interface)、[Visual Studio](https://learn.microsoft.com/en-us/visualstudio/ide/quickstart-ide-orientation?view=vs-2022)、[Windows Terminal](https://learn.microsoft.com/windows/terminal/panes)
- [RStudio](https://docs.posit.co/ide/user/ide/guide/ui/ui-panes.html)、[MATLAB](https://www.mathworks.com/help/matlab/matlab_env/change-the-desktop-layout.html)、[ZeroBrane Studio](https://studio.zerobrane.com/doc-getting-started)

- [Visual C++ 6.0 工作区示例](https://www.tenouk.com/visualcplusmfc/visualcplusmfc1.html) 和 [VC6 示例](https://cloud.tencent.com/developer/article/2543419)
- [Sublime Text](https://www.sublimetext.com/)
- [Jupyter Notebook 文档](https://jupyter-notebook.readthedocs.io/en/stable/notebook.html)
- [Navicat 查询示例](https://developer.aliyun.com/article/1145085)

- [VS Code 用户界面](https://code.visualstudio.com/docs/editing/getting-started/userinterface) 和 [主题说明](https://code.visualstudio.com/docs/configure/themes)
- [IntelliJ IDEA 主窗口](https://www.jetbrains.com/help/idea/guided-tour-around-the-user-interface.html)
- [Eclipse Java 透视图](https://help.eclipse.org/latest/topic/org.eclipse.jdt.doc.user/concepts/concept-java-perspective.htm) 和 [Java 控制台示例](https://javatutorialhq.com/java/java-hello-world/)
- [Code::Blocks 用户手册](https://www.codeblocks.org/docs/main_codeblocks_en3.html)
- [Dev-C++ 界面示例](https://csp.wiki/docs/Start/01-Basic/02) 和 [Embarcadero Dev-C++ 产品页](https://www.embarcadero.com/free-tools/dev-cpp)
