# 使用的项目、协议与许可

**简体中文** · [English](THIRD_PARTY_NOTICES.en.md)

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

## CentOS 7 工作区

预览版使用 [sharp](https://sharp.pixelplumbing.com/) 离线压缩内嵌素材。此工具不随应用分发，用户无需安装。菜单、窗口标题及终端文字实时排版。部分工具栏和桌面图标取自用户提供的界面参考图。GitHub 预览版用 Canvas 绘制渐变背景，未打包 CentOS 原版壁纸。项目 MIT 许可不覆盖第三方图片和商标。预览版用于本地体验，公开分发前请先核对相关权限。

## 编辑器与终端工作区

VS Code、Dev-C++、Android Studio（Android 头像）、HBuilderX、Navicat 和 Visual C++ 6.0 的图标采用用户提供的素材。Visual C++ 6.0 图标使用图像工具去除白底并整理轮廓。图标使用 sharp 压缩为透明 WebP，Navicat 保留 32 × 32，其余为 48 × 48，随 HTML 内嵌。公开分发前请核对素材与商标使用权限。

1.4 版增加 mode/xml、css、htmlmixed、php、go、rust、shell、r、octave、lua、powershell 和 addon/mode/simple，来自下述同版本 CodeMirror。C# 和 Kotlin 复用 clike，Batch 使用自写基础分词器。

此前已引入同一 CodeMirror 5.65.20 发布包中的 mode/clike、mode/javascript、mode/sql 和 addon/fold，用于 SQL、C、C++、Java、JS、TS 分词和折叠，沿用 MIT 许可。[参考资料](docs/IDE.md) 列出了文档和示例截图的出处。新增界面用 HTML、CSS 和 SVG 绘制，不分发上述网页截图。各产品名称和标识归相应权利方所有，项目自身许可不包含第三方商标。
