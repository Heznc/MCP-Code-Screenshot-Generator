# Editor and terminal reference

[简体中文](IDE.md) · **English**

Click the top-left app icon to switch workspaces. Each starts with editable examples and retains its own drafts. These layouts approximate familiar interfaces. Menus expose the operations supported by PyDesk Snap.

| Workspace | Initial file | Main controls |
| --- | --- | --- |
| VS Code | main.py | Explorer, minimap, terminal |
| IntelliJ IDEA | Main.java | Project, Java editor, Run |
| Eclipse | Main.java | Package Explorer, Outline, Console |
| Code::Blocks | main.cpp | Management, Sources, Logs & others |
| Dev-C++ | main.cpp | Classic 5.11 layout and compiler toolbar |
| Visual C++ 6.0 | main.cpp | Win32 Debug, Workspace and Build |
| Sublime Text | main.py | Folders, minimap and Build Output |
| Jupyter Notebook | ScoreLab.ipynb | Code, Markdown and plain text output |
| Navicat | 学生成绩.sql | Connections, SQL and editable grid |
| WebStorm | index.html | Project, CSS and Terminal |
| HBuilderX | index.html | Green theme, project manager and console |
| PhpStorm | index.php | PHP project and Run |
| GoLand | main.go | Go editor and console |
| RustRover | main.rs | src tree and Cargo log |
| CLion | main.cpp | C++ project and build folder |
| Android Studio | MainActivity.kt | Android project, Kotlin and Build |
| Visual Studio 2022 | Program.cs | C# editor and Solution Explorer on the right |
| RStudio | scores.R | Source, environment, files and console |
| MATLAB | scores.m | Ribbon, folder, command window and workspace |
| ZeroBrane Studio | main.lua | Lua project and output |
| CMD | cmd1.txt | Classic command prompt |
| Windows Terminal | powershell1.txt | PowerShell, CMD and Bash tabs |

## Editing and export

Import UTF-8 text by dragging files or pressing `Ctrl+O`. Each import is limited to 2 MiB. Use `Ctrl+S` to download the current file and `Ctrl+F` to search. In file editors, `Ctrl+B` usually toggles the tree and `Ctrl+J` toggles the output pane. Drag pane dividers to resize.

Use settings or double-click the active tab to change the displayed path, font, first line and other file options. Edit the output pane and press F5 to preview. The camera exports a whole window, source, results, a combined image or separate images in a ZIP. Long captures expand folded regions and can span multiple pages. Supplied results retain a simulation label.

- **VC6** uses F7 for the Build log and F5 for Run output. Select the desired pane before capture.
- **Sublime Text** uses Ctrl+B or F5 for Build Output. Click the minimap to navigate.
- **Jupyter** imports one nbformat 4 file with 1–100 cells. Save the old draft first. Use +, move arrows and the pencil to edit cells. Shift+Enter previews the current cell and advances. Ctrl+S exports the notebook. Keep the original for rich output and metadata.
- **Navicat** accepts spreadsheet text in the 文本 panel. Put headings first. Tabs are preferred. Simple commas also work, without CSV quoting rules. Edit the 结果 1 grid directly. Beyond 1,000 records, 80 columns or 150,000 characters, results display as text.
- **RStudio and MATLAB** list assignments from the source. Expressions are not evaluated.

## Windows terminals

Enter simulates a few commands at the final prompt, including echo, pwd, cd without arguments, whoami and clear or cls. Enter other results by hand. Shift+Enter inserts a newline. Ctrl+Enter adds a prompt. Change title, prompt and font in settings. Ctrl+O imports a transcript and Ctrl+S downloads a text copy. Capture just the contents or the entire window at 1× or 2×.

CMD uses one window. Windows Terminal lets you add a tab with +, choose a profile from the dropdown and reopen closed tabs from the menu. Neither runs an operating system shell.

## File formats

Generic file editors use case-insensitive extensions. HTML, PHP and JavaScript display as source. The Python main view accepts only .py files. Jupyter treats code cells as Python.

| Syntax | Extensions |
| --- | --- |
| Python, Java, C | .py, .java, .c |
| C++ | .cpp, .cc, .cxx, .h, .hpp |
| JavaScript, TypeScript, SQL | .js, .ts, .sql |
| HTML, CSS, PHP | .html, .htm, .css, .php |
| C#, Go, Rust | .cs, .go, .rs |
| Shell, PowerShell, Batch | .sh, .bash, .ps1, .bat, .cmd |
| R, MATLAB, Kotlin, Lua | .r, .m, .kt, .kts, .lua |

There are 20 syntax modes and 31 extensions when plain .txt and .md files and Jupyter .ipynb are included. MATLAB uses Octave-compatible rules. Batch highlights common keywords.

For direct offline access, append a workspace identifier to the HTML filename, for example `Python-Demo.html#webstorm`, `#cmd` or `#terminal`. Local and AI modes use their own launchers.

Only Python in Local and AI supports actual execution. For a reference list of product guides and UI examples, see [interface sources](IDE.md#界面参考).
