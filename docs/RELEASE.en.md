# Maintainer guide

[简体中文](RELEASE.md) · **English**

## Build and test

From the checkout containing `VERSION` and `build.py`, use Python 3.9 or later.

```powershell
py -3 build.py
py -3 -m unittest discover -s tests -v
Get-FileHash -Algorithm SHA256 .\dist\*.zip
Get-Content .\dist\SHA256SUMS.txt
```

Edit `src/` and rebuild the generated HTML. Use `--html-only` for a quick local build. Compare the generated checksums with the manifest. Check that both languages link correctly in all ZIPs.

On a development machine with Playwright and Chrome, run the scripts in `tests/browser_*.py` individually. The MCP browser test uses a temporary directory and exercises the approval prompt and cancellation. It never approves execution. Test real runs separately with trusted examples.

## Prepare the release

1. Update `VERSION`, the server version, bilingual changelogs, edition guides and release notes. Review [third-party notices](../THIRD_PARTY_NOTICES.en.md).
2. Check the intended remote and branch. Review the staged diff and exclude personal files, exports, temporary data and ZIPs.
3. Commit the source and generated HTML. Create an annotated version tag matching `VERSION` and push the branch and tag.
4. Create a draft release from that tag. Use the [bilingual notes](RELEASE-NOTES-v1.4.0-preview.1.md) and upload the three ZIPs and `SHA256SUMS.txt` from `dist/`. Mark preview builds as pre-releases.
5. Check file names and hashes before publishing, then verify the release page and downloads. The repository workflow builds and tests only.

The automatic GitHub source archives do not replace the three user editions.

The GitHub project name is **MCP Code Screenshot Generator**. Describe how agents write code and export screenshots with simulated output through MCP. Keep relevant topics such as `mcp-server`, `code-screenshot`, `ai-agents` and `code-to-image`. Existing release assets retain the `PyDeskSnap` prefix.
