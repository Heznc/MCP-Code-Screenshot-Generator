# 维护者指南 · 从源码包发布到 GitHub

**简体中文** · [English](RELEASE.en.md)

## 在哪里构建

- 解压源码包，进入含有 `build.py` 和 `VERSION` 的 `MCP-Code-Screenshot-Generator/` 目录。已有仓库时，进入仓库根目录。
- 构建产物位于 `dist/`。只把三个发行 ZIP 和校验清单作为发布附件，避免提交个人工作区和临时导出文件。

## 1. 本地构建

用 Windows PowerShell 进入项目根目录。Python 3.9+ 即可，无需 npm、pip 或联网。

```powershell
py -3 build.py
py -3 -m unittest discover -s tests -v
Get-FileHash -Algorithm SHA256 .\dist\*.zip
Get-Content .\dist\SHA256SUMS.txt
```

只更新 HTML 可用 `py -3 build.py --html-only`。请修改 `src/`，不要手改生成的 HTML。`VERSION` 控制帮助页及压缩包名。打包脚本按文件清单生成，不会把本机目录下其他文件打进去。

构建后手动检查以下内容。

- 断网打开 HTML，导入、保存、同名取消、清除工作区，依次试五种截图。
- 启动 Local，在两个示例文件上试正常、边界和空输入，再改一行代码确认旧输出不会被当作新结果截图。
- 在 AI 临时工作区检查文件读写、过期版本拒绝、运行前拒绝和本人允许的流程。不要让 AI 替人批准。
- 确定仓库配图未出现私有目录、账号、课堂资料和临时链接。确认同意自有代码按 MIT 发布，核对署名与仓库名称。
- 见 [第三方清单](../THIRD_PARTY_NOTICES.md)。公开前请确认界面和文档截图中的 PC 与 Python 图标可用于拟发布的项目。

## 2. 第一次上传

在 GitHub 上创建一个属于自己的空仓库，不要自动生成 README 或许可证。按需要选择可见性。将下面的 OWNER 和 REPO 替换为实际值。已有 Git 仓库不要重复初始化，先确认远端地址。

```powershell
git init -b main
git add .
git status --short
git diff --cached --stat
```

核对待提交文件后，再执行以下命令。只有最后两条 push 会把内容和标签传到远端。

```powershell
git commit -m "Release MCP Code Screenshot Generator v1.4.0"
git remote add origin https://github.com/OWNER/REPO.git
git tag -a v1.4.0 -m "MCP Code Screenshot Generator v1.4.0"
git push -u origin main
git push origin v1.4.0
```

如果不使用命令行，可用 GitHub Desktop 将项目根目录建为本地仓库并发布，确认包括 .gitignore、.gitattributes 和 .github 隐藏目录。不要上传包含 releases 的外层目录。

## 3. 创建一条 Release，挂三个版本包

在 GitHub 的 Releases 中新建草稿，选择 `v1.4.0` 标签。标题填写 `MCP Code Screenshot Generator v1.4.0`，正文使用 [发布说明](RELEASE-NOTES-v1.4.0.md)。将三个版本 ZIP 和 SHA256SUMS.txt 一起拖入附件区，先保存草稿，检查下载包名称和版本号，再决定是否公开发布。不要用 GitHub 自动生成的 Source code 附件替代这三个用户包。

也可使用已登录的 GitHub CLI 创建草稿。请先完成标签推送，并确认当前仓库和远端正确。

```powershell
gh release create v1.4.0 --draft --verify-tag --title "MCP Code Screenshot Generator v1.4.0" --notes-file docs/RELEASE-NOTES-v1.4.0.md dist/MCP-Code-Screenshot-Generator-v1.4.0-Offline.zip dist/MCP-Code-Screenshot-Generator-v1.4.0-Local.zip dist/MCP-Code-Screenshot-Generator-v1.4.0-AI.zip dist/SHA256SUMS.txt
```

参考 [GitHub Releases 管理](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository) 与 [gh release create](https://cli.github.com/manual/gh_release_create)。

## 4. 以后更新

更新中英文文档及三个版本的入门说明。先更新 VERSION、CHANGELOG、发布说明和下载包名。MCP 工具版本在 python_lite_mcp.py 的 serverInfo 中单独维护。重新构建并测试，提交后使用新标签。工作流只做构建与测试，不会替你公开仓库或发布 Release。

GitHub 项目名为 **MCP 代码截图生成器**（MCP Code Screenshot Generator）。仓库简介应说明 AI 写代码、通过 MCP 导出模拟截图的流程。保留 `mcp-server`、`code-screenshot`、`ai-agents` 和 `code-to-image` 等主题。正式版发行包使用 `MCP-Code-Screenshot-Generator` 前缀。

## 可选的 MCP 浏览器回归测试

开发机安装 Playwright 和 Chrome 后，在构建完成的源码根目录运行 python tests/browser_mcp.py。测试用临时目录和独立的无头浏览器，覆盖 24 个工作区、截图尺寸、导出内容、冲突检测和取消运行申请。测试不会批准代码执行。这些依赖不进入分发包。

新增工作区的交互、缩放、长图和分图可用 python tests/browser_ide.py 、python tests/browser_notebook.py 和 python tests/browser_languages.py 验证。
