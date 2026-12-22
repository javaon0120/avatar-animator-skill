<p align="center"><img src="skills/avatar-animator/persona-mcp/assets/drop.svg" width="64" height="64" alt=""></p>

<h1 align="center">Avatar Animator</h1>

<p align="center">
  <strong>用 AI 让你的 SVG 角色动起来。</strong>
</p>

<p align="center"><sub><a href="README.md">English</a> · <strong>简体中文</strong> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a></sub></p>

<p align="center">
  <a href="#快速开始">快速开始</a> ·
  <a href="#核心功能">核心功能</a> ·
  <a href="#应用场景">应用场景</a> ·
  <a href="#文档">文档</a>
</p>

![紫色方块眨眼，绿色芽苗跳起，橙色水滴歪头。](docs/assets/guide/hello.webp)

## 项目介绍

Avatar Animator 是一款面向设计师和开发者的 AI 动画创作技能。导入一个 SVG，或从内置造型开始，就能在浏览器里为角色设计表情和动作。你可以直接告诉 AI 角色该看向哪里、何时点头、停顿多久，边预览边调整。

做好的动画可以导出为图片或视频，也可以通过 React 或 Web SDK 接入产品。例如，让语音助手在倾听、思考和回答时展现不同的神态。

https://github.com/user-attachments/assets/efe16f76-83d3-45d9-9676-c7d6b15fa777

## 核心功能

### 设计角色造型

从工具栏的五种造型中选一个，或导入自己的 SVG。选好颜色，拖动角色就能从不同角度观察它。

![橙色水滴、紫色方块、黄色三角形、蓝色圆形和粉色八边形。](docs/assets/guide/shapes.png)

想试试这株芽苗？保存 [sprout.svg](docs/assets/guide/sprout.svg)，点击 **+** 打开文件，将颜色设为 `#25BD88`，再播放 **Happy**。

![芽苗从 SVG 轮廓变成有眼睛的角色，最后笑弯了眼。](docs/assets/guide/import.png)

### 17 种动作与表情预设，一键赋予角色个性

歪头倾听、俏皮地眨眼，或是开心地跳起来。每个预设都搭配好了眼神、表情和身体动作，选一个就能让你的 SVG 角色演起来。

![Listening, Thinking, Speaking](docs/assets/guide/presets-listen-think-talk.webp)

![Idle, Working, Look Around](docs/assets/guide/presets-idle-work-look.webp)

![Blink, Wink, Nod](docs/assets/guide/presets-blink-wink-nod.webp)

![Curious, Skeptical, Confused](docs/assets/guide/presets-curious-doubt-puzzle.webp)

![Bounce, Spin, Happy](docs/assets/guide/presets-jump-spin-happy.webp)

![Shake Head, Surprised](docs/assets/guide/presets-shake-surprise.webp)

### 没有你想要的动作？用 AI 自己创作。

在左侧对话里描述动作，右侧画布就能预览效果。想让角色多看一眼？接着说一句「转头后多停半秒」，看看它的反应有什么不同。

![OpenCode 对话与画布示意 — 先向左看，再转头。回到正面，轻轻点一下头。 转头后多停半秒，再点头。](docs/assets/guide/agent-zh-CN.webp)

<p align="center"><sub>OpenCode 对话与画布示意</sub></p>

<details>
<summary>复制两轮提示词，试试同一个动作</summary>

**01 · Quick glance**

> 创建一个名为 Quick glance 的两秒循环动作。先向左看，再把头转过去。回到正面，点一下头。在当前角色上播放。

**02 · Long glance**

> 把第二版保存为 Long glance。转头后多停半秒，保持点头速度不变，缩短结尾的停顿。

要复现图中的动作，把 [Quick glance](docs/assets/guide/quick-glance.json) 和 [Long glance](docs/assets/guide/long-glance.json) 的关键帧交给 AI，让它分别调用 `save_motion` 保存。

</details>

#### 支持哪些 AI Agent？

- **[OpenCode](https://opencode.ai/docs/skills/)** — 桌面版已实测，安装插件后可用 `/avatar` 打开画布。
- **[Codex](https://developers.openai.com/codex/skills/) · [Claude Code](https://code.claude.com/docs/en/skills) · [Cursor](https://cursor.com/docs/context/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/)** — 可通过 Skill 接入，需要允许执行本地 Node.js 命令。

### 导出与接入

可以导出循环动画用于原型，也可以通过 **React** 或 **Web SDK** 接入应用。两种下载包都包含离线预览和可独立运行的播放器。

<p align="center"><img src="docs/assets/guide/export.png" width="740" alt="导出面板选中了 1024 × 1024 的透明 PNG。"></p>

## 应用场景

**让人看出语音助手正在听。** 将应用的对话状态关联到播放器。麦克风开启时播放 `listen`，用户说完后切换到 `think`，播报回复时播放 `talk`，结束后回到 `idle`。

| 场景 | 试试这样做 |
| --- | --- |
| 交互网站 | 打开帮助面板时让角色探头，提交问题后点头。 |
| 操作反馈 | 上传时播放 **Working**，成功后播放 **Happy**，需要重试时配上 **Confused**。 |
| 表情包和社交媒体 | 将眨眼导出为循环 GIF，或在产品公告里加入一段 MP4。 |

## 快速开始

需要 [Node.js 22+](https://nodejs.org/)、现代浏览器和能执行本地命令的 AI 智能体。

**1. 在项目目录下安装技能**

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator
```

**2. 在该项目中新建对话，打开画布**

> 打开 Avatar Animator，让我看到画布。

如果浏览器没有自动打开，请访问 AI 返回的本地网址。

**3. 在同一对话里创作第一个动作**

> 让橙色水滴抬头看，眨两次眼，然后开心地轻轻跳一下。把动作保存为 Hello，循环播放。

## 文档

[技能说明（英文）](skills/avatar-animator/SKILL.md) · [中文使用指南](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/avatar-animator-skill/avatar-animator) · [报告问题](https://github.com/javaon0120/avatar-animator-skill/issues)

<details>
<summary>兼容的客户端与本地设置</summary>

智能体需要能加载技能，并在浏览器所在的电脑上运行 Node.js 命令。连接 `persona` MCP 服务后可直接调用工具。OpenCode 的独立插件还提供 `/avatar` 命令。草稿保存在浏览器里，AI 请求的画布设置和预览可能会进入当前对话。

</details>

<details>
<summary>导出格式与浏览器支持</summary>

| 用途 | 在 Export 中选择 |
| --- | --- |
| 静态图 | **PNG** 保存透明背景的当前帧，**SVG** 保留原始轮廓。 |
| 动画 | **GIF** 循环播放，**MP4** 导出视频，两者均为白底。**WebM** 保留透明背景。 |
| 互动角色 | 选择 **Web SDK** 或 **React**，打开 `index.html` 离线预览，再将应用状态关联到 `idle`、`think`、`nod` 等动作。 |
| 项目备份 | **JSON** 保存角色设置和自定义动作。 |

视频导出取决于浏览器可用的编码器。

</details>

<details>
<summary>可以不用 AI 试用吗？</summary>

```bash
git clone https://github.com/javaon0120/avatar-animator-skill.git
cd avatar-animator-skill
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

打开终端显示的网址，在画布下方选择 **Thinking**。

</details>

<details>
<summary>什么样的 SVG 效果最好？</summary>

使用透明背景的单一轮廓，在中心附近留出放眼睛的空间。可以参考 [sprout.svg](docs/assets/guide/sprout.svg)。

</details>

**许可证** — 仓库目前未声明适用于整个项目的许可证。依赖项请参阅[第三方声明](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt)。
