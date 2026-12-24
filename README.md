# PyDesk Snap

**把在别处写好的 Python 脚本带到临时电脑上，打开浏览器，导入代码，导出一张完整的代码与结果图。**

[下载 v1.0.0](https://github.com/Heznc/PyDeskSnap/releases/tag/v1.0.0) · [选版本](#选版本) · [操作教程](docs/GUIDE.md) · [AI 接入](README-AI.md) · [版本差异](docs/EDITIONS.md) · [构建与发布](docs/RELEASE.md) · [项目依赖](THIRD_PARTY_NOTICES.md)

在宿舍用 VS Code 写好两个脚本，到机房做演示，发现电脑上没有熟悉的 IDE，也来不及装插件。只要机器上有 Python，就能用 Local 打开这两个文件，边输入边看结果，最后把代码和输出一起放进实验报告。只有浏览器时，也能先用 Offline 整理代码、导出配图。

![本机版导入 main.py 和 summary.py，输入四个分数后显示平均分和及格人数](docs/images/local.png)

## 选版本

三个下载包共用 **v1.0.0** 的编辑器和截图功能。解压后按下表启动即可，无需安装大型 IDE、Node.js 或项目专用的 pip 包。

| 你手上的电脑 | 下载包 | 第一步 |
| --- | --- | --- |
| 只有浏览器，想做代码配图 | **[Offline](https://github.com/Heznc/PyDeskSnap/releases/download/v1.0.0/PyDeskSnap-v1.0.0-Offline.zip)** | 双击 `Python-Demo.html` |
| 已装 Python，要跑代码、交实验报告 | **[Local](https://github.com/Heznc/PyDeskSnap/releases/download/v1.0.0/PyDeskSnap-v1.0.0-Local.zip)** · 推荐 | Windows 双击 `Start-Python.cmd` |
| 已有支持 MCP 的 AI 客户端，想让 AI 读写代码和截图 | **[AI](https://github.com/Heznc/PyDeskSnap/releases/download/v1.0.0/PyDeskSnap-v1.0.0-AI.zip)** | 阅读 [AI 配置](README-AI.md)，使用 Codex CLI 时可运行 `Start-AI.cmd` |

在项目的 **Releases** 中按包名选一个即可。如果你拿到的是完整仓库，根目录也提供上述三个入口，可直接使用。Local 和 AI 都需要本机 Python 3.9+。建议使用当前受支持的 Python 版本，以及桌面版 Chrome 或 Edge。

## 为什么做这个工具

- **只在这台电脑上用十分钟。** 不必迁移 IDE 配置，打开页面就能改代码。使用公用电脑时，离开前可以单独清除本工作区草稿。
- **写代码和交付截图发生在不同电脑。** 在任意编辑器写好 UTF-8 的 `.py`，用 U 盘带走。支持一次多选或拖入同目录的多个脚本，导入时不执行，也不覆盖磁盘文件。
- **代码超过一屏，结果还得另截。** 顶栏相机一次导出代码与结果，自动展开滚动区。报告有两个粘贴位置时，选择分图 ZIP 即可。
- **想让多份作业或教程的配图一致。** 统一的深色 Python 编辑界面、行号、语法高亮和中文输出，可选 1× 或 2×。不必在每台电脑上重新配主题。

## 用随包示例跑一次

1. 解压 **[Local](https://github.com/Heznc/PyDeskSnap/releases/download/v1.0.0/PyDeskSnap-v1.0.0-Local.zip)**，双击 `Start-Python.cmd`，保留启动窗口。浏览器自动打开。
2. 点 **导入 .py** 或按 `Ctrl + O`，同时选中 `examples/main.py` 和 `examples/summary.py`。左侧点 `main.py`。
3. 按 `Shift + F10`，在运行栏输入 `58 76 90 96` 并回车。应看到 **平均分 80.0，及格 3/4 人**。只导入入口文件会缺少 `summary` 模块。
4. 点相机保存合图。相机旁的箭头还可以只截代码、只截结果、分别保存两张图或截取整个工作台。`Ctrl + S` 单独下载当前源码。

**只想看效果？** 直接打开 HTML，点相机试一下。下面是随包 `scores.py` 的离线示例。手填的结果保留“模拟输出”标识。

![直接导出的代码和模拟结果合图](docs/images/example.png)

## 作业、教程与运行环境

如果要求提交真实运行证据，请用 Local 或 AI 实际执行再截图。修改任何脚本后需重新运行才能导出对应的本机结果。截图不会替你运行程序。若课程明确要求某个特定 IDE 的原生截图，请使用指定软件，并如实说明运行环境。

适合命令行 Python 小程序、课堂练习和文档配图。只导入平铺的 `.py` 文件，运行目录为临时目录。不会搬运虚拟环境、数据集或目录结构，不会自动安装程序依赖。运行过程没有系统级沙箱，请只运行可信代码。详见 [安全与隐私](SECURITY.md)。

## 给开发者

`src/` 存放可编辑界面源码，`vendor/` 提供离线编辑器，根目录的 `Python-Demo.html` 是已构建的便携文件。修改源码后运行以下命令。

```powershell
py -3 build.py
py -3 -m unittest discover -s tests -v
```

构建会更新 HTML，在 `dist/` 生成三个发布包及 SHA-256 清单。请勿直接修改生成文件。参见 [发布教程](docs/RELEASE.md) 和 [更新记录](CHANGELOG.md)。

## 许可与致谢

项目自有代码采用 [MIT](LICENSE)。网页内嵌 [CodeMirror 5.65.20](https://github.com/codemirror/codemirror5) 的编辑器、Python 模式及活动行插件。版本、源码位置与许可见 [第三方清单](THIRD_PARTY_NOTICES.md)。PyDesk Snap 为独立项目，与 JetBrains、Python 软件基金会及 AI 客户端厂商无隶属或官方合作关系。
