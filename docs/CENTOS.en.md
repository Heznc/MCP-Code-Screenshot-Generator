# CentOS 7 terminal simulation

[简体中文](CENTOS.md) · **English**

Click the app icon at the top left and select **CentOS 7**. To return to Python, use the VMware-style icon in the same corner. Switch back if a Python program is waiting for input.

## Modes

- **Shell.** Enter `help` for supported commands. Try `cd 桌面`, `pwd`, `vim demo.c`, `ls` and `cat demo.c`. Up and Down browse history. This view cannot run a compiler or a shell script.
- **Vim.** Press `i` to insert, then Escape to return to normal mode. Enter `:w` to save a virtual file, `:wq` to save and quit or `:q!` to discard edits. Common motion keys, arrows and a subset of Vim actions work. Double-click a virtual desktop file to reopen it.
- **Custom transcript.** The first switch copies the current text. Select all and paste your own transcript. Pasting multiple commands can also switch modes. Captures retain the simulation label.

## Window and screenshots

Drag the title bar to move the terminal or drag its edges and corners to resize. Double-click the title bar to maximize or restore. Restore a minimized window from the lower-left taskbar. Under 编辑 → 终端设置, change user, host, folder, filename, font, theme and dimensions.

The desktop follows the browser size. 查看 controls scaling and fullscreen. 虚拟机 selects a mode. Open 文件 or the clock button with a plus sign to capture. Right-click for shortcuts.

- **截终端** captures the visible terminal window.
- **截全图** captures the simulated desktop with its VMware-style frame. Standard layout uses 1284 × 883. Select live layout to preserve the current proportions. 2× doubles the pixel dimensions.

Import UTF-8 .txt, .log or .md files as transcripts and source files into Vim. Ctrl+S downloads text to disk. Vim's `:w` writes only to browser storage. Clearing the Python workspace also clears CentOS drafts.

The public preview draws a blue gradient on Canvas. The VM, files and shell are simulated. Product names and artwork belong to their respective owners.

## AI example

> Switch to CentOS, size the terminal to 800 × 460, open demo.c in Vim and paste the supplied text. Capture the terminal, save and quit, show the file with cat, then capture the desktop.

The tools share the AI tab. Offline drafts stay separate.
