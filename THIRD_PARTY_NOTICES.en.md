# Third-party notices

[简体中文](THIRD_PARTY_NOTICES.md) · **English**

## Bundled code

[CodeMirror 5.65.20](https://www.npmjs.com/package/codemirror/v/5.65.20) is the bundled third-party code library. The [MIT license and copyright](vendor/codemirror/LICENSE) are retained in the source and generated HTML. The editor, base CSS, folding and active-line add-ons, simple mode helper and syntax modes are embedded for offline use.

The modes include Python, C-like, JavaScript, SQL, XML, CSS, mixed HTML, PHP, Go, Rust, shell, R, Octave, Lua and PowerShell. C# and Kotlin use C-like mode. Batch uses a small project-specific tokenizer.

## Runtime and development

- Users supply [CPython](https://www.python.org/). Local execution, the MCP server, build script and unit tests use the standard library.
- The project implements a subset of [Model Context Protocol](https://modelcontextprotocol.io/specification/2025-11-25) using stdio and JSON-RPC. No AI model or MCP SDK is included.
- Browser APIs provide file selection, SVG, Canvas, Blob and downloads. The project handles image capture and uncompressed ZIP exports.
- Codex CLI is an optional client. [Playwright](https://playwright.dev/python/) and Chrome are used for browser tests. The GitHub workflow uses actions/checkout and actions/setup-python. None is bundled in the app.

## Branding and images

The PC icon came from a PyCharm reference screenshot and is embedded in the CSS. The project draws the Python file icon with SVG. The VS Code, Dev-C++, Android, HBuilderX, Navicat and Visual C++ 6.0 images were supplied by the user. The Visual C++ image had its background removed and outline cleaned. WebP versions use 48 × 48 pixels except Navicat at 32 × 32.

Some simulated VM controls and icons are based on supplied reference images. The public preview draws a blue gradient instead of packaging the CentOS wallpaper. [Sharp](https://sharp.pixelplumbing.com/) was used during asset preparation and is not distributed. See [interface references](docs/IDE.md#界面参考).

The project MIT license covers original code only. It does not grant rights to third-party images, trademarks or logos. Check applicable permissions before redistribution. The project is independent of the software vendors represented in the interface.
