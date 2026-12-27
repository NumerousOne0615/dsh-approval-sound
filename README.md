# dsh-approval-sound

A DSH plugin that plays a short two-note chime whenever DeepSeek Harness asks for your approval to run a tool.

一个 DSH 插件：智能体请求工具审批时播放两声短促提示音。

Repository: <https://github.com/NumerousOne0615/dsh-approval-sound>

## Behavior

- Plays a chime for each new tool-approval request. User questions (`ask_user_question`) stay silent.
- The same pending approval does not chime again.
- Audio is synthesized with Web Audio; no audio files and no network requests are used.
- After a page reload, click or type once so the browser allows audio playback.
- Approval interface, session content, and tool execution are untouched.

## Install

### DSH Desktop

1. Open **Plugins** (**插件**).
2. Choose **Add plugin** (**添加插件**).
3. Enter `dsh-approval-sound` (npm) or `github:NumerousOne0615/dsh-approval-sound` (GitHub).
4. Install it, then enable it.

### CLI

From npm:

```sh
dsh plugin --profile web add dsh-approval-sound
```

From GitHub:

```sh
dsh plugin --profile web add github:NumerousOne0615/dsh-approval-sound
```

Replace `web` with the profile you launch.

## 安装

在 **插件** 页选择 **添加插件**，输入 `dsh-approval-sound` 或 `github:NumerousOne0615/dsh-approval-sound`，安装后启用。命令行可运行：

```sh
dsh plugin --profile web add github:NumerousOne0615/dsh-approval-sound
```

## Disable or uninstall

Turn the **Approval prompt sound** (**权限审批提示音**) plugin off in **Plugins**, or remove the package from your profile.

## Known limitations

- DSH exposes only each session's highest-precedence pending interaction. An approval hidden by a question chimes when it becomes visible.
- After reconnecting, DSH may re-present a still-pending approval as a new request; it can chime again.
- The browser may block audio until the page has received a click or keypress since it loaded.

## Development

The host half is an empty loader seat (`index.js`). The browser half (`client.js`) watches `ctx.uiSession.pendingInteractions` and plays a 880 Hz / 1318.51 Hz Web Audio chime for newly pending approvals. It uses no dependencies and no build step.

## License

MIT. See [LICENSE](LICENSE).
