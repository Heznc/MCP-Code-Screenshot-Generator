# Security and privacy

[简体中文](SECURITY.md) · **English**

## Before running code

Local and AI run Python with your account’s permissions. There is **no filesystem or network sandbox**. Temporary directories, environment filtering, timeouts and output limits do not prevent harmful actions. Review every file the script can import and avoid elevated privileges. Code may access files, connect to the network or start child processes. Stop controls the current script process only.

## Local service

The runner binds to `127.0.0.1` and checks the host, origin and a per-launch token. Do not share the launch URL or console screenshots. Keep the port private. The default Local port is 48756 with a fallback if occupied. This is a single-user tool.

## Data handling

- Offline editing and downloads take place in the browser. Save files and clear the relevant drafts before leaving a shared computer.
- Real runs copy source into a temporary folder. Files created elsewhere remain after cleanup.
- AI uses a separate temporary tab. The connected client can read, edit and reset drafts, send input, manipulate virtual files and generate exports. Each Python run requires browser approval. Other client capabilities are outside this project’s control.
- The client may send tool results to its model provider. Keep credentials and personal information out of the workspace. Check images for usernames and local paths before sharing.
- AI images go to `AI-Captures/` and text or projects to `AI-Exports/`. Browser downloads are separate. Resetting drafts does not delete files on disk.
- Preserve simulation labels and report the environment that actually ran the code.

## Reporting a problem

Use a private maintainer contact or private vulnerability reporting if available. Include the version, operating system and minimal steps to reproduce. Omit tokens, private paths and personal data.
