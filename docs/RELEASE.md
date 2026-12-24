# 维护者指南 · 从源码包发布到 GitHub

## 先分清两个目录

- `repository/` 是要提交到 Git 的项目根目录，含点文件、源码、截图、许可证和已构建 HTML。若已进入仓库，可以直接从构建开始。
- `releases/` 仅用于发布页附件。不要把外层总包、用户工作区、课程文档或三份 ZIP 再提交到仓库。自行构建时相同的发布文件出现在 `dist/`。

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
git commit -m "Release PyDesk Snap v1.0.0"
git remote add origin https://github.com/OWNER/REPO.git
git tag -a v1.0.0 -m "PyDesk Snap v1.0.0"
git push -u origin main
git push origin v1.0.0
```

如果不使用命令行，可用 GitHub Desktop 将项目根目录建为本地仓库并发布，确认包括 .gitignore、.gitattributes 和 .github 隐藏目录。不要上传包含 releases 的外层目录。

## 3. 创建一条 Release，挂三个版本包

在 GitHub 的 Releases 中新建草稿，选择 `v1.0.0` 标签。标题填写 `PyDesk Snap v1.0.0`，正文使用 [发布说明](RELEASE-NOTES-v1.0.0.md)。将三个版本 ZIP 和 SHA256SUMS.txt 一起拖入附件区，先保存草稿，检查下载包名称和版本号，再决定是否公开发布。不要用 GitHub 自动生成的 Source code 附件替代这三个用户包。

也可使用已登录的 GitHub CLI 创建草稿。请先完成标签推送，并确认当前仓库和远端正确。

```powershell
gh release create v1.0.0 --draft --verify-tag --title "PyDesk Snap v1.0.0" --notes-file docs/RELEASE-NOTES-v1.0.0.md dist/PyDeskSnap-v1.0.0-Offline.zip dist/PyDeskSnap-v1.0.0-Local.zip dist/PyDeskSnap-v1.0.0-AI.zip dist/SHA256SUMS.txt
```

参考 [GitHub Releases 管理](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository) 与 [gh release create](https://cli.github.com/manual/gh_release_create)。

## 4. 以后更新

先更新 VERSION、CHANGELOG、发布说明和下载包名。MCP 工具版本在 python_lite_mcp.py 的 serverInfo 中单独维护。重新构建并测试，提交后使用新标签。工作流只做构建与测试，不会替你公开仓库或发布 Release。

仓库简介建议填写“轻量 Python 编辑与截图工具。支持离线 HTML、本机交互运行、长截图与 MCP，适合机房、课堂演示和实验报告。” 推荐主题为 `python`、`code-screenshot`、`offline`、`mcp`、`education`。
