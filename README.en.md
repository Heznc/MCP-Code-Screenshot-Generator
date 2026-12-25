# PyDesk Snap

[简体中文](README.md) · **English**

**Turn source files, output, and terminal transcripts into readable screenshots.** Bring one HTML file to a shared computer and start editing in a browser. If you need to test a Python script, use the computer’s Python interpreter.

`v1.4.0-preview.1` · 24 workspaces · 20 syntax modes · 31 file extensions · 31 MCP tools

[Download this preview](https://github.com/Heznc/PyDeskSnap/releases/tag/v1.4.0-preview.1) · [User guide](docs/GUIDE.en.md) · [Workspaces](docs/IDE.en.md) · [CentOS 7](docs/CENTOS.en.md) · [MCP](README-AI.en.md) · [Changes](CHANGELOG.en.md)

## Export your first image

1. Extract a release ZIP. Open `Python-Demo.html` in desktop Chrome or Edge.
2. Click the app icon at the top left and choose **WebStorm**. Select `index.html` or `style.css` in the file tree and edit the sample.
3. Click the camera, then **完整 IDE 界面** (entire window). The downloaded image includes the file tree, editor and simulated output.

![The workspace menu groups general tools and terminals, web and backend tools, desktop and mobile tools, and data and classic tools](docs/images/workspaces-1.4.png)

## Which ZIP should I download?

| Goal | Edition | Start here |
| --- | --- | --- |
| Edit files or prepare a handout on a shared computer | **Offline** | Open `Python-Demo.html`. Works without a network connection. |
| Run Python with interactive input | **Local** | On Windows with Python 3.9+, launch `Start-Python.cmd`. |
| Let an AI client edit and export a temporary workspace | **AI** | [Register the MCP server](README-AI.en.md), then request `open_workspace`. |

All editions share the same interface. AI includes Local. Opening the HTML directly always starts offline mode. The interface uses Chinese and some English IDE labels. The guides include both languages.

## What you can do

- **Move between computers.** Bring UTF-8 files from another editor, drag them into a compatible workspace, then press `Ctrl+S` to download an edited copy.
- **Capture code beyond the viewport.** Export code, output, both together, a ZIP of separate images, or the complete editing window. Choose 1× or 2×. Very long captures may span multiple images.
- **Prepare a demonstration.** Edit notebook cells, paste a result grid in Navicat, or prepare transcripts in CMD, Windows Terminal or CentOS 7.
- **Use AI for repeated captures.** Switch workspaces, edit text, adjust panels and export images or source from a connected client.

## What actually runs?

Only the **Python** workspace launched through Local or AI executes Python. The other views simulate output. They include no compilers, database connections, notebook kernels or virtual machines. F5 in a simulated IDE previews supplied text even for a Python file.

For a real run, look for **本机运行** (local run) and check the exit code. AI requests require your approval in the browser every time.

![The Local edition shows the average and pass count for four scores](docs/images/local.png)

## Build from source

From the folder containing `build.py`, run the following commands to generate the HTML, three release archives and SHA-256 manifest.

```powershell
py -3 build.py
py -3 -m unittest discover -s tests -v
```

The UI lives in `src/` and uses CodeMirror 5.65.20. [MIT](LICENSE) covers original code. See [notices](THIRD_PARTY_NOTICES.en.md) for third-party assets. PyDesk Snap is an independent project unaffiliated with the vendors represented by its views.

[Security and privacy](SECURITY.en.md) · [Edition comparison](docs/EDITIONS.en.md) · [Release guide](docs/RELEASE.en.md)
