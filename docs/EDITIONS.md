# PyDesk Snap 1.4 版本选择

**简体中文** · [English](EDITIONS.en.md)

三个包共用同一个 HTML。临时电脑只有浏览器时，选 **Offline**。本机已经有 Python 并且要实际运行时，选 **Local**。需要 AI 读取当前代码和导出文件时，选 **AI**。

| 能力 | Offline | Local | AI |
| --- | :---: | :---: | :---: |
| 离线编辑、语法高亮、导出模拟结果 | ✓ | ✓ | ✓ |
| 24 个工作区，包括 CentOS 7、CMD、Windows Terminal | ✓ | ✓ | ✓ |
| Jupyter 笔记本导入导出与 Navicat 表格编辑 | ✓ | ✓ | ✓ |
| 使用本机 Python 运行脚本、输入数据和停止程序 | — | ✓ | ✓ |
| 独立 AI 页面和 31 个 MCP 工具 | — | — | ✓ |
| 启动入口 | `Python-Demo.html` | `Start-Python.cmd` | 配置 `Start-AI.cmd` 后由客户端打开 |

## 安装和迁移

- **只带一个文件。** 单独复制 `Python-Demo.html` 即可离线使用。HTML 内含样式、编辑器、图标和说明，不需要联网下载资源。
- **要实际运行。** 完整解压 Local 或 AI 包并准备 Python 3.9+。只有 Python 主工作区能实际运行。其他编辑器和终端只作模拟展示。
- **要使用 AI。** 额外准备支持本地 stdio 的 MCP 客户端。服务不含模型。客户端本身可能需要联网。详见 AI 包中的 `README-AI.md`。
- **从旧版升级。** 先导出旧版临时草稿，把新版解压到独立目录，保留原有源码和图片。AI 服务注册使用绝对路径，移动目录后需检查客户端配置。

[开始使用](GUIDE.md) · [各编辑器与文件格式](IDE.md) · [CentOS 7 终端](CENTOS.md)
