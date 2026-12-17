# Command & Terminal Viewer (`terminal-viewer-plugin`)

[![License](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)
[![Version](https://img.shields.io/badge/Version-v1.0.0-emerald.svg)](https://github.com/OstroCowork/terminal-viewer-plugin)
[![Type](https://img.shields.io/badge/Type-plugins-violet.svg)](https://marketplace.ostrojs.com/plugins/terminal-viewer-plugin)
[![Category](https://img.shields.io/badge/Category-devtools-sky.svg)](https://marketplace.ostrojs.com/plugins/terminal-viewer-plugin)
[![Marketplace](https://img.shields.io/badge/Marketplace-Ostro%20Cowork-0ea5e9.svg)](https://marketplace.ostrojs.com/plugins/terminal-viewer-plugin)
[![Team](https://img.shields.io/badge/Team-%40OstroCowork%2Fplugins-slate.svg)](https://github.com/orgs/OstroCowork/teams/plugins)

## Overview & Features

Official default plugin (`official_default`, `removable: true`, `audience: system_only`, `trustStatus: verified_official`) that opens executed shell commands from the execution tree in a dedicated right-hand drawer with captured output and one-click re-run.

- **Execution Output Inspection**: Displays the executed command (`$ ...`), working directory (`cwd`), completion/error status badge, and captured `stdout`/`stderr` output in a monospace scrollable pane.
- **One-Click Re-Run**: Re-executes the command inside its recorded `workspacePath` via `node:child_process` (`exec` with a 30-second timeout and 1 MB max buffer) and updates the drawer with execution duration (`ms`).
- **Clipboard Copy**: Copies the raw command string directly to the clipboard from the drawer header.
- **Service Provider**: Exposes the `terminal-viewer` service (`openCommand`, `rerunCommand`) for Core and sibling components.

## Architecture & Files

| File | Responsibility |
| :--- | :--- |
| [`package.json`](./package.json) | Plugin manifest, activation events (`onStartupFinished`), tool dependencies, launcher, commands, and permissions. |
| [`extension.js`](./extension.js) | Main-process runtime registering `terminal-viewer.openCommand`, `terminal-viewer.rerunCommand`, and providing the `terminal-viewer` service. |
| [`ui.tsx`](./ui.tsx) | React drawer component (`chat.drawer` / `terminal-viewer`) rendering command metadata, status badge, **Re-Run Command** / **Copy Command** actions, and output `<pre>` pane. |
| [`ui.js`](./ui.js) | Compiled CommonJS UI bundle loaded by the renderer. |
| [`README.md`](./README.md) | Plugin documentation. |
| [`CHANGELOG.md`](./CHANGELOG.md) | Release history. |

## Contributed Slots, Settings Menu & Commands

- **UI Slot**: `chat.drawer` (`viewId`: `terminal-viewer`)
- **Drawer / Right Section**: `drawer: "terminal-viewer"`, `rightSection: true`
- **Launcher**: `Terminal` (icon: `terminal`, primary: `true`, command: `terminal-viewer.openCommand`, defaultArgs: `{ "command": "pwd", "status": "completed" }`)
- **Dependencies**: `coreTools: ["run_command"]`, `tools: ["port_listener_inspector"]`
- **Provided Service**: `terminal-viewer` (`{ openCommand, rerunCommand }`)

| Command | Description |
| :--- | :--- |
| `terminal-viewer.openCommand` | Opens the `terminal-viewer` drawer with `{ command, workspacePath, output, status }`. |
| `terminal-viewer.rerunCommand` | Re-runs `{ command }` in `{ workspacePath }` (30s timeout, 1 MB buffer) and updates the drawer with fresh output and `durationMs`. |

## Permissions & Database Schema

### Permissions
- `shell`
- `ui.drawer`

### Database Schema
None — this plugin does not declare any SQLite migrations.

## Configuration

This plugin does not declare a `settingsSchema`.

## Installation & Copyright

Install directly inside Ostro Cowork via deep link:

```text
ostro-cowork://install?type=plugins&slug=terminal-viewer-plugin&repo=https://github.com/OstroCowork/terminal-viewer-plugin
```

Copyright © 2026 Amar Kumar Singh (OstroJS / Ostro Cowork) — Apache-2.0
