# 使用的项目、协议与许可

## 随包分发的第三方代码

唯一内嵌的第三方代码库是 [CodeMirror 5](https://github.com/codemirror/codemirror5)，版本 **5.65.20**。来源为 [npm 的 codemirror 5.65.20 发布包](https://www.npmjs.com/package/codemirror/v/5.65.20)，采用 **MIT** 许可。原作者的版权声明和许可全文保留在 [vendor/codemirror/LICENSE](vendor/codemirror/LICENSE)，也写入了独立 HTML 文件开头。

| 仓库中的相对路径 | 用途 |
| --- | --- |
| `vendor/codemirror/lib/codemirror.js` | 编辑器、行号、选区、输入和滚动 |
| `vendor/codemirror/lib/codemirror.css` | 编辑器基础样式 |
| `vendor/codemirror/mode/python/python.js` | Python 分词和语法高亮 |
| `vendor/codemirror/addon/selection/active-line.js` | 高亮当前行 |

用户下载包将上述资源合并到 `Python-Demo.html`，无需联网访问 CDN。源码仓库保留对应原文件。

## 运行所用环境与协议

- [CPython](https://www.python.org/) 由用户电脑提供，未附带解释器。本地运行、MCP 服务、构建和基础测试使用 Python 标准库。
- [Model Context Protocol](https://modelcontextprotocol.io/specification/2025-11-25) 是 AI 版使用的工具调用协议。项目自行实现所需的 stdio、JSON-RPC 和 tools 子集，没有打包官方 SDK 或大模型。
- 浏览器提供 File、SVG、Canvas、Blob 和下载功能。项目代码负责生成截图和无压缩 ZIP，未引入截图或压缩库。
- Codex CLI 是可选的外部客户端。开发阶段使用 [Playwright](https://playwright.dev/python/) 与 Chrome 做浏览器验证，二者不随包分发，也不是最终用户依赖。

## 界面与示例

工作台左上角保留了原型中来自 PyCharm 界面截图的 PC 图标。图像以 PNG 形式内嵌在 `src/app.css` 的 `header .logo` 规则及生成的 HTML 中。Python 文件图标使用项目内的 SVG 绘制。教程截图也展示了这些标识。

项目的 MIT 许可适用于自有代码，不授予第三方图标或商标的使用权。PyDesk Snap 为独立项目，与 JetBrains 及 Python 软件基金会无隶属关系。公开分发前请核对图标使用权限，必要时替换图标、重新构建并更新截图。未打包 PyCharm 源码、字体或个人文档。

## 仓库维护工具

GitHub 工作流引用 [actions/checkout](https://github.com/actions/checkout) 和 [actions/setup-python](https://github.com/actions/setup-python)，用于检出源码和设置构建环境。它们不随下载包分发。
