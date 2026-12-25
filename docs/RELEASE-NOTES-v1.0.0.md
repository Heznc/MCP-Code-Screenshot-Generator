# PyDesk Snap v1.0.0 · 把 Python 代码带到临时电脑上

在自己的编辑器写代码，到机房用浏览器打开。导入 .py，选择入口，运行并截图。只想做代码配图的时候，连 Python 都不用安装。

## 下载哪个包

| 文件 | 用途 |
| --- | --- |
| `PyDeskSnap-v1.0.0-Offline.zip` | 只有浏览器。打开 Python-Demo.html，编辑代码、预览模拟输出或截图 |
| `PyDeskSnap-v1.0.0-Local.zip` | 推荐给课程实验。电脑已有 Python，可以真实运行、交互输入、停止和截图 |
| `PyDeskSnap-v1.0.0-AI.zip` | 包含 Local，另有 12 个 MCP 工具。请阅读 README-AI.md |
| `SHA256SUMS.txt` | 以上三个 ZIP 的 SHA-256 校验清单 |

解压后阅读包内 README.md。Windows 的本机运行入口为 Start-Python.cmd。推荐 Chrome 或 Edge，运行版需本机 Python 3.9+。下载包不含 Python、IDE 或 AI 模型。

## 试一下

在 Local 中选择 examples/main.py 和 examples/summary.py，选中 main.py 后按 Shift + F10。输入 `59 60 61`，应得到平均分 60.0、及格 2/3 人。点击顶部相机即可保存结果。

## 使用边界

仅支持平铺的 .py 文件，第三方依赖需要在运行环境中已安装。模拟输出会标明来源。运行器没有系统级沙箱，只执行可信代码。共享电脑上请导出源码并清除草稿。

## English · Original v1.0.0 release

Use Offline to edit and capture Python source in a browser. Local adds interactive runs with Python 3.9+. AI includes Local and a temporary workspace with 12 MCP tools in the original release.

Extract the ZIP and read README.md. On Windows, start Local with Start-Python.cmd. Import examples/main.py and examples/summary.py, select main.py and press Shift+F10. Enter 59 60 61 to obtain an average of 60.0 with two of three scores passing. Click the camera to save an image.

Only flat Python projects are supported. External dependencies must already be installed. Simulated output remains labeled. Run trusted files only and clear drafts before leaving a shared computer.
