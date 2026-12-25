# Choosing a PyDesk Snap edition

[简体中文](EDITIONS.md) · **English**

| Capability | Offline | Local | AI |
| --- | :---: | :---: | :---: |
| Edit and capture all 24 workspaces | Yes | Yes | Yes |
| Notebook import and SQL result grids | Yes | Yes | Yes |
| Local Python with input and stop controls | — | Yes | Yes |
| Temporary AI tab and 31 MCP tools | — | — | Yes |

- **Offline** needs only `Python-Demo.html` and a desktop browser. It works without a network connection.
- **Local** adds the Python launcher. Extract everything, ensure Python 3.9+ is available, then open `Start-Python.cmd` on Windows. Only the main Python workspace runs code.
- **AI** adds a local stdio MCP server. A compatible client provides the model and may need internet access. See `README-AI.en.md` in the AI package. Running the ordinary Local launcher does not connect the client.

Before upgrading, export drafts and keep the previous files. Extract to a separate folder and verify the MCP server’s absolute path if you move it.

[Start here](GUIDE.en.md) · [Editors](IDE.en.md) · [CentOS](CENTOS.en.md)
