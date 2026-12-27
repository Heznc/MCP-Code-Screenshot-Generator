![MCP Code Screenshot Generator · AI writes code and MCP exports a preview](docs/images/cover-en.png)

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong>　｜　
  <a href="https://github.com/Heznc/MCP-Code-Screenshot-Generator/releases/download/v1.4.0/MCP-Code-Screenshot-Generator-v1.4.0-AI.zip"><strong>Download AI edition ↓</strong></a> · <a href="README-AI.en.md">Set up MCP</a> · <a href="https://github.com/Heznc/MCP-Code-Screenshot-Generator/releases/tag/v1.4.0">All editions and checksums</a>
</p>

**MCP Code Screenshot Generator** (formerly PyDesk Snap) lets an AI agent write code and call a local Model Context Protocol (MCP) server to turn the source and simulated output into a single PNG. Describe an example for a tutorial, blog post or class demo. If you already have the code, drop it into the browser and export screenshots offline without installing a full IDE.

**31 MCP tools** · **24 workspaces** · **20 syntax modes** · **31 file extensions** · [![v1.4.0](https://img.shields.io/badge/release-v1.4.0-238636)](https://github.com/Heznc/MCP-Code-Screenshot-Generator/releases/tag/v1.4.0)

## From a prompt to a screenshot

Extract the **AI edition** and make sure Python 3.9+ is available. On Windows with Codex CLI installed, open `Start-AI.cmd` and confirm the path to register `python-lite`. For other local stdio clients, see the [MCP configuration](README-AI.en.md). Start a new chat and try this prompt.

> Open the Python workspace with python-lite. Write scores.py to calculate the mean of 86, 92, 78 and 96. Print “Average” and the value to one decimal place. Do not run the program. Work out the expected result, supply it with set_mock_output, then call capture to export the code and output together as a 2× PNG. Return the image path.

<p align="center">
  <img src="docs/images/mcp-example.png" width="550" alt="MCP export showing the Python source, Average: 88.0 and a simulated output label at bottom right">
</p>

This image came from the MCP server. The AI client writes the code and predicts the output. `python-lite` handles layout and export. **模拟输出** in the lower right means the output is simulated and the program did not run.

<details>
<summary>See the MCP calls behind this screenshot</summary>

| Tool | Input |
| --- | --- |
| `open_workspace` | Start a temporary workspace. The initial view is Python. |
| `create_file` | Set `name` to `scores.py` and pass the generated source as `code`. |
| `configure_python` | `{"project":"ScoreLab","font":18,"dir":"D:\\Demo","exe":"python"}` |
| `set_mock_output` | `{"text":"Average: 88.0","exit_code":0}` |
| `capture` | `{"kind":"both","scale":2}` saves the PNG under `AI-Captures/` beside the server script. |

To verify the result, ask the agent to call `run_code`, review the request in the browser and approve it yourself before exporting a local run.

</details>

## Export manually, even offline

[User guide](docs/GUIDE.en.md) · [Workspaces](docs/IDE.en.md) · [CentOS 7](docs/CENTOS.en.md) · [Compare editions](docs/EDITIONS.en.md) · [Changes](CHANGELOG.en.md)

1. Extract a release ZIP. Open `Python-Demo.html` in desktop Chrome or Edge.
2. Click the app icon at the top left and choose **WebStorm**. Select `index.html` or `style.css` in the file tree and edit the sample.
3. Click the camera, then **完整 IDE 界面** (entire window). The downloaded image includes the file tree, editor and simulated output.

![The workspace menu groups general tools and terminals, web and backend tools, desktop and mobile tools, and data and classic tools](docs/images/workspaces-1.4.png)

## Which ZIP should I download?

Starting with v1.4.0, downloads use the `MCP-Code-Screenshot-Generator` prefix. Your current `python-lite` registration still works.

| Goal | Download ZIP | Start here |
| --- | --- | --- |
| Edit files or prepare a handout on a shared computer | [**Offline**](https://github.com/Heznc/MCP-Code-Screenshot-Generator/releases/download/v1.4.0/MCP-Code-Screenshot-Generator-v1.4.0-Offline.zip) | Open `Python-Demo.html`. Works without a network connection. |
| Run Python with interactive input | [**Local**](https://github.com/Heznc/MCP-Code-Screenshot-Generator/releases/download/v1.4.0/MCP-Code-Screenshot-Generator-v1.4.0-Local.zip) | On Windows with Python 3.9+, launch `Start-Python.cmd`. |
| Let an AI client edit and export a temporary workspace | [**AI**](https://github.com/Heznc/MCP-Code-Screenshot-Generator/releases/download/v1.4.0/MCP-Code-Screenshot-Generator-v1.4.0-AI.zip) | [Register the MCP server](README-AI.en.md), then request `open_workspace`. |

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
