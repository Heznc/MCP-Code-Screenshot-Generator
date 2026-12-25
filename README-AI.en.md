# PyDesk Snap 1.4 · AI collaboration

[简体中文](README-AI.md) · **English**

The AI edition connects a local stdio MCP client to a temporary browser tab through `python-lite`. Its **31 tools** cover **24 workspaces**. Bring your own client and model. The server cannot take over an existing offline or Local tab.

## Connect and verify

1. Extract the AI archive to a permanent writable folder. Keep `Python-Demo.html`, `local_runner.py` and `python_lite_mcp.py` together. Install Python 3.9+ if needed.
2. On Windows with the Codex CLI available, double-click `Start-AI.cmd`. Verify the folder before pressing Y. If the name already exists the script reports its registered path and leaves it unchanged.
3. Open a new chat and ask the client to perform this read-only test.

> Use python-lite to open a workspace. Read its state, switch to Navicat, and report the current filename and language. Do not edit or execute anything.

First use opens the default browser. **AI · 已连接** in the Python view indicates a connection. A fresh Navicat draft should report `学生成绩.sql` and SQL. Then ask for a 2× full-window capture and a separate SQL source file.

| Export method | Where the files go |
| --- | --- |
| `capture` | `AI-Captures/` beside the server script |
| `export_text` | `AI-Exports/` beside the server script |
| Camera or Ctrl+S | Browser downloads |

For other stdio clients, replace the example path with an absolute path. If you lack `py.exe`, use the full Python executable path and omit `-3`.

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

## If only 12 or 28 tools appear

Run `codex.exe mcp get python-lite` in PowerShell and inspect the path.

- **Correct 1.4 path but missing tools.** Export temporary drafts first. Fully quit Codex, reopen it and start a new chat. Check for `switch_workspace` and `ide_state`. Refreshing HTML alone does not reload a client tool list.
- **Old installation.** Check that the registration belongs to this project and record its settings. To migrate, remove the old registration with `codex.exe mcp remove python-lite`, then run `Start-AI.cmd` from the new folder. This leaves your files in place.
- **Missing drafts.** Save files from the other tab and import them on the AI page. Opening the HTML directly always starts offline mode.
- **Revision conflict.** Read the latest state, compare the edits and use the new revision before writing.

## Try three tasks

> In Windows Terminal, create a Bash tab. Enter the transcript I supply. Export its contents, the whole window and a text copy. Do not run system commands.

> Read the Jupyter cell list. After the first cell, add a code cell with 2 + 3 and simulated output 5. Export a notebook image and the project ZIP containing the .ipynb file.

> Switch to Python. Read main.py and write a script to sum one line of numbers. Request a run and wait for my approval. Send 2 3 5, check the exit code and verify the result is 10 before saving a combined capture.

Review **all** files yourself before allowing a run. Approval and execution each have a separate 120-second timeout. There is no system sandbox. Avoid credentials and private data in code, input and screenshots.

## Workspace routing

| Workspace | Identifier | Read first | Edit |
| --- | --- | --- | --- |
| Python | `python` | `get_code` | `set_code`, `python_edit` |
| CentOS 7 | `centos` | `get_terminal` | `terminal_command`, `terminal_edit` |
| CMD and Windows Terminal | `cmd`, `terminal` | `ide_state` | `ide_edit`, `ide_view` |
| Other editors | See below | `ide_state` | `ide_edit`, `ide_view` |

Use these identifiers with `switch_workspace`.

- `vscode`, `sublime`, `idea`, `eclipse`
- `webstorm`, `hbuilderx`, `phpstorm`, `goland`, `rustrover`
- `androidstudio`, `visualstudio`, `clion`, `zerobrane`
- `rstudio`, `matlab`, `jupyter`, `navicat`
- `codeblocks`, `devcpp`, `vc6`

**Windows Terminal** uses `workspace="terminal"`. Its capture kinds are `whole` for the window and `code` for the contents. The capture kinds `terminal` and `vm` belong to CentOS.

## Editor workflows

1. Choose a workspace and call `ide_state`. Read the active file, language, panels, code, output and revision. Pass `ide` to inspect another editor.
2. For `ide_edit`, use `action="update"` with the current `revision`. Set code, output, filename or display options as needed. Actions `create`, `select` and `close` manage tabs. Closing keeps the draft.
3. Use `ide_view` to set tree visibility, output pane, outline, sidebar width, bottom height, scale, line, query or tab. Available titles are in `panels`.
4. Export with `capture` or `export_text`. Only reset a draft when explicitly requested, with confirmation and its current revision.

| Workspace | Details |
| --- | --- |
| WebStorm / HBuilderX | Select `style.css` by filename, then read the revision before changing it. |
| Windows Terminal | Use `code` for a transcript, `command` for the prompt and `project` for the tab title. Create tabs with `profile` or switch via `tab` using `powershell`, `bash` or `cmd`. |
| Visual C++ 6.0 | Set `build_log` and `output` separately. Select Build or Run before exporting. |
| Sublime Text | Standard file operations and the Build Output panel. |
| Jupyter | Select cells by filename. Use `code`, `output`, `cell_type` and `count`. Cell indexes start at zero. Moving, duplicating and removing require a revision. Removal also requires `confirm=true`. Export a project ZIP for the notebook. |
| Navicat | Supply SQL as `code` and tab-separated rows as `output`. Put headings first. No database is contacted. |

## All 31 tools

| Tool | Purpose |
| --- | --- |
| open_workspace | Open the temporary tab. A new Python project starts with an empty main.py. |
| get_workspace | Read the current view, options, selection and revision. Use help=true for page help. |
| switch_workspace | Select a workspace. Entering fullscreen requires a user click. |
| ide_state | Inspect editor files, text, output and layout. |
| ide_edit | Create, select, edit, close or reset a draft. |
| ide_view | Adjust layout, tabs, zoom and cursor position. |
| list_files | List Python files and the active script. |
| create_file | Create a Python file without overwriting another. |
| switch_file | Select a Python file by name. |
| get_code | Read Python code and its revision. |
| set_code | Write Python code using its current revision. |
| configure_python | Adjust project, display paths, filename, font, numbering and capture scale. |
| python_view | Manage panes, search, selections, symbols, tabs and output. |
| python_edit | Replace text or a selection, undo or redo. |
| import_python | Import a list of name and code pairs. Replacing a file needs its revision. |
| run_code | Request approval for one Python run. |
| get_output | Read output, phase and exit code. Optional wait_ms up to 8000. |
| send_input | Send one line to a running Python process. |
| stop_run | Cancel pending approval or stop the current script. |
| set_mock_output | Set labeled simulated text and optional exit code. |
| capture | Save PNG or ZIP images and return the local path. |
| export_text | Export code, output, a project ZIP, a terminal transcript or a virtual file. |
| get_terminal | Read the simulated CentOS session, geometry, history and revision. |
| configure_terminal | Set simulated user, host, path, file, font and theme. |
| terminal_window | Adjust CentOS size, position, visibility, zoom and capture layout. |
| terminal_command | Submit a simulated command. Use help for the built-in list. |
| terminal_edit | Edit a shell line, Vim buffer or free transcript. |
| terminal_vim | Send supported Vim keys and save or quit commands. |
| terminal_file | List, read, write or open simulated files in the current directory. |
| terminal_view | Find, select, scroll or navigate command history. |
| reset_workspace | Clear a Python or CentOS area only on explicit request and with the required revision and confirmation. |

## Capture and data boundaries

`capture` accepts `code`, `out`, `both` (default), `whole` and `pair`. For CentOS choose `terminal` or `vm` and `standard` (1284 × 883) or `live` layout. Use scale 1 or 2. Large images can fall back to 1× or a paged ZIP. With `preview=true`, a single PNG up to 1.5 MB also returns to the client. The transfer limit is 32 MB. Capturing never starts a program.

For a completed local run, check `kind=local`, `phase=finished`, `stale=false` and the exit code. Rerun after editing. A simulated result is not evidence of execution.

Use the current file revision before editing. For a Python reset use `workspace_revision` from `get_workspace`. For CentOS use the revision from `get_terminal`. Text offsets are zero-based UTF-16 indexes with an exclusive end. Displayed line numbers follow the editor.

The tools work on the temporary workspace. They do not grant general access to the clipboard, arbitrary local folders or other browser tabs. A connected client may send tool responses to its model provider. See [security and privacy](SECURITY.en.md).
