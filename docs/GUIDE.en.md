# PyDesk Snap 1.4 user guide

[简体中文](GUIDE.md) · **English**

| Goal | Entry point | Requirements |
| --- | --- | --- |
| Capture code, output or an entire window | `Python-Demo.html` | Any edition and a desktop browser |
| Run Python | `Start-Python.cmd` | Local or AI, Windows and Python 3.9+ |
| Work with an AI client | Ask it to call `open_workspace` | AI edition and a registered `python-lite` server |

## 1. Move a project to a temporary computer

For a simple web project, bring `index.html`, `style.css` and `Python-Demo.html`. Save the source files as UTF-8 before moving them.

1. Open `Python-Demo.html`. Click the **PC** icon in the upper left and select **HBuilderX** or **WebStorm** under **Web 与后端**.
2. Press `Ctrl+O` and select both files, or drag them into the window. If a sample has the same name, check the existing draft before replacing it.
3. Switch files in the tree. Use `Ctrl+S` for each file you want to keep. The browser downloads a copy and leaves the original untouched.
4. Use the camera to capture the code. For a tutorial, edit the text in the output pane before exporting a combined image. The editor displays HTML as text and does not execute the page.

Click the current app icon to switch workspaces. Each keeps separate drafts. Switching views does not transfer files.

## 2. Choose an image

In Python, click the camera for a combined image or its arrow for more choices. Other editors open the menu from the camera itself.

| Menu label | Result |
| --- | --- |
| 代码与结果合图 | A single PNG with code and output |
| 代码和结果分开保存 / 代码和结果分图 ZIP | Separate code and output images in a ZIP |
| 完整代码 / 仅完整代码 | Source with highlighting |
| 完整运行结果 / 仅运行结果 | Output only |
| 完整 IDE 界面 / 整个 IDE 界面 | Full workspace, excluding browser chrome |

Choose 1× for sharing or 2× for placing an image in a document. Long code expands automatically. Oversized captures may fall back to 1× or be split into a ZIP. Use separate images when a long screenshot looks too small on the page.

Manual downloads appear in the browser’s download history. Save the source separately if readers need editable text.

## 3. Run the two-file Python sample

1. Extract **Local** or **AI**. On Windows, launch `Start-Python.cmd` and keep the console open. Use the page it opens.
2. In **Python**, press `Ctrl+O`. Select both `examples/main.py` and `examples/summary.py`. The first reads input and imports a function from the second.
3. Select `main.py` and press `Shift+F10`. Type one set of scores in the input box and press Enter. Run again for each test case.
4. Check **本机运行** and the exit code before exporting. Press `Ctrl+F2` to stop a running program.

| Input | Expected output | Meaning |
| --- | --- | --- |
| `58 76 90 96` | 平均分 80.0，及格 3/4 人 | Average 80.0, three passing |
| `59 60 61` | 平均分 60.0，及格 2/3 人 | A score of 60 passes |
| Empty line | 没有输入分数 | No scores entered |

To select an interpreter, run `py -3 -I .\local_runner.py` in PowerShell from the extracted folder. For an activated virtual environment, use `python -I .\local_runner.py` instead.

Up to 100 Python files share a flat temporary directory. The request limit is 2 MiB including encoding overhead. Each run has a 120-second limit and a combined 256 KiB output limit. The runner does not install packages, copy datasets or retain temporary files.

There is no system sandbox. Review the script and its imports. Run only trusted code. The display path in settings does not change the interpreter.

## 4. Notebooks, tables and terminals

**Jupyter Notebook.** Save the current draft before importing one `.ipynb` with `Ctrl+O`. Use + to insert a cell, the arrows to move it, and the pencil to edit text output. `Shift+Enter` previews and advances. `Ctrl+S` saves the whole notebook. Supported inputs use nbformat 4 and up to 100 cells. Code, Markdown source and plain text results are retained. Keep the original for rich output, attachments and extension metadata. No kernel runs here.

**Navicat.** Edit SQL above, then open **文本** and paste the sample below. The first row contains column names.

```text
id,name,score
1,Lin,86
2,Chen,92
```

Choose **结果 1** to edit the grid. Tab-separated spreadsheet data also works. The query and grid are independent. No database connection is made.

| Workspace | Try this | Capture |
| --- | --- | --- |
| CMD | Enter `echo hello`. Change the prompt in settings. | Camera for contents or window |
| Windows Terminal | Open Bash from the dropdown beside + and enter `pwd`. | Active tab or whole window |
| CentOS 7 | Drag an edge to resize the terminal and enter `help`. | File menu for terminal or desktop |

In both Windows views, paste a transcript, use `Shift+Enter` for a line break or `Ctrl+Enter` for a prompt. CentOS also offers Vim and free text. None of these terminals runs a system shell.

[Editor and terminal reference](IDE.en.md) · [CentOS walkthrough](CENTOS.en.md)

## 5. Use an AI client

In the AI package, read `README-AI.en.md`. With Codex CLI on Windows, `Start-AI.cmd` checks and registers the server. Try the following in a new chat.

> Use python-lite to open WebStorm, select style.css and export a 2× code image. Do not run anything. Return the saved path.

AI opens an independent temporary tab. In Python, look for **AI · 已连接**. Save and reimport files from ordinary tabs. Captures go to `AI-Captures/` and text or projects to `AI-Exports/`. If tools are missing, check the registered path, save your drafts, restart the client and start a fresh chat.

Review Python files yourself before approving any run. Supplied output remains labeled **模拟输出** (simulated output).

## 6. Troubleshooting

| Symptom | What to check |
| --- | --- |
| Only .py files are accepted | Switch from Python to the right editor first. |
| Only a preview button appears | Launch Local or AI and use the new page. |
| `No module named 'summary'` | Import both sample files and select `main.py`. |
| Text import fails | Resave as UTF-8 in the original editor. |
| Last run cannot be captured | Wait for completion. Rerun after edits or switching entry files. |
| A draft is missing | Check the browser, address, launch method and selected workspace. |

## 7. Before leaving a shared computer

Check that downloaded files open. **清除工作区** in Python clears Python and CentOS drafts together. In other editors, use **重置此工作区** in their settings. Clear Windows terminal transcripts separately for each tab. Close the temporary AI page and launcher. Check browser downloads and AI export folders separately because clearing drafts leaves files on disk.
