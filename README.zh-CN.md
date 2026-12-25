<p align="center"><img src="docs/assets/logo.png" width="64" height="64" alt=""></p>

<h1 align="center">Bot Avatar Lab</h1>

<p align="center">
  <strong>创建你自己的机器人头像。</strong>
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

Bot Avatar Lab 是一款面向设计师和开发者的 AI 动画创作技能。导入一个 SVG，或从内置造型开始，就能在浏览器里为角色设计表情和动作。你可以直接告诉 AI 角色该看向哪里、何时点头、停顿多久，边预览边调整。

做好的动画可以导出为图片或视频，也可以通过 React 或 Web SDK 接入产品。例如，让语音助手在倾听、思考和回答时展现不同的神态。

![Bot Avatar Lab 功能演示](docs/examples/bot-avatar-lab.webp)

## 核心功能

### 设计角色造型

从工具栏的四种造型中选一个，或导入自己的 SVG。选好颜色，拖动角色就能从不同角度观察它。

![橙色水滴、紫色方块、黄色三角形和蓝色圆形。](docs/assets/guide/shapes.png)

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

同一个角色，三种用法。把喜欢的一帧存成透明图片，导出会动的聊天贴纸，或让它跟着应用状态切换动作。点击下方文件名即可下载真实样例。

| 透明图片 | 循环动画 |
| :---: | :---: |
| <img src="docs/examples/sprout.png" width="240" alt="Sprout"> | <img src="docs/examples/bounce.gif" width="240" alt="Bounce"> |
| [PNG](docs/examples/sprout.png) · [SVG](docs/examples/sprout.svg) | [GIF](docs/examples/bounce.gif) |

#### 导出的代码

**React** · `Avatar/Persona.jsx` · [React ZIP](docs/examples/sprout-react.zip)

```jsx
  useEffect(() => {
    const bot = mountPersona(canvas.current, project)
    player.current = bot
    bot.ready.catch(console.error)
    return () => { bot.destroy(); player.current = null }
  }, [project])
```

**Web SDK** · `Avatar/persona-player.d.mts` · [Web SDK ZIP](docs/examples/sprout-web.zip)

```ts
export interface PersonaPlayer {
  readonly ready: Promise<void>
  readonly motions: string[]
  exportPNG(size?: number): Promise<Blob>
  play(name?: string, options?: {loop?: boolean, speed?: number}): void
  stop(): void
  seek(name: string, ms: number): void
  lookAt(x: number, y: number): void
  lookAt(): void
  setExpression(name?: string): void
  setMaterial(material: 'flat' | 'plush', furLength?: number): void
  destroy(): void
}
```

解压后打开 `Avatar/index.html` 即可离线预览。React 项目可将整个 `Avatar` 目录复制到 `src`。

## 应用场景

### 语音笔记 · 让用户知道什么时候可以开口

用户说“记一下，周五下午三点评审”时，角色歪头倾听。提交录音后它开始思考，直到音频真正开始播放才切换为回答。

![语音笔记 · 让用户知道什么时候可以开口](docs/examples/voice.webp)

`listen` → `think` → `talk` → `idle`

> **试着对 AI 说** · 把角色接到录音和音频事件上。收到文字回复时继续思考，播报结束或被打断时回到待机。

<details>
<summary>查看接入示例 · React</summary>

```jsx
import Persona from './Avatar/Persona.jsx'

export function VoiceNote({ recording, pending, playing }) {
  const motion = recording ? 'listen' : playing ? 'talk' : pending ? 'think' : 'idle'
  return <Persona size={160} motion={motion} />
}
```

</details>

### 文件上传 · 失败了也知道下一步怎么做

上传到 60% 时网络中断，角色露出困惑的表情，页面同时给出原因和重试按钮。重试成功后，它才笑起来。

![文件上传 · 失败了也知道下一步怎么做](docs/examples/upload.webp)

`work` → `puzzle` → `work` → `happy`

> **试着对 AI 说** · 上传时循环播放 Working。失败时保留文件并提供重试，等服务器确认成功再播放 Happy。

<details>
<summary>查看接入示例 · Web SDK</summary>

```html
<canvas id="mascot" width="180" height="180" style="width:180px;height:180px"></canvas>
```

```js
import { mountPersona } from './Avatar/persona-player.mjs'

const project = await fetch('./Avatar/bot.persona.json').then(r => r.json())
const bot = mountPersona(document.querySelector('#mascot'), project)
await bot.ready
document.querySelector('#mascot').addEventListener('personaend', () => bot.play('idle'))

async function submit(file, upload, showRetry) {
  bot.play('work')
  try {
    await upload(file)
    bot.play('happy')
  } catch (error) {
    bot.play('puzzle')
    showRetry(error, () => submit(file, upload, showRetry))
  }
}
```

</details>

### 英语陪练 · 答错了，先给一点提示

哪一个词能填进“种子长出了一棵小 ___ ”？选了 stone，角色歪头给线索。改选 sprout，它就笑着展示完整例句。

![英语陪练 · 答错了，先给一点提示](docs/examples/quiz.webp)

`idle` → `curious` → `happy`

> **试着对 AI 说** · 第一次答错时先提示，不公布答案。第二次答错再展示解析，答对时让角色笑起来。

<details>
<summary>查看接入示例 · Web SDK</summary>

```html
<canvas id="mascot" width="180" height="180" style="width:180px;height:180px"></canvas>
```

```js
import { mountPersona } from './Avatar/persona-player.mjs'

const project = await fetch('./Avatar/bot.persona.json').then(r => r.json())
const bot = mountPersona(document.querySelector('#mascot'), project)
await bot.ready
document.querySelector('#mascot').addEventListener('personaend', () => bot.play('idle'))

function answer(word, attempt) {
  if (word === 'sprout') {
    bot.play('happy')
    return 'A tiny green sprout grew from the seed.'
  }
  bot.play(attempt === 1 ? 'curious' : 'nod')
  return attempt === 1 ? 'It just started to grow.' : 'A sprout is a young plant.'
}
```

</details>

### 品牌贴纸 · 把团队常用的四句话做成表情包

保留同一套造型和配色，在 **Export → GIF** 中依次选择下方动作。点击贴纸可查看并保存 320 × 320 的循环 GIF。

| 收到 | 交给我 | 搞定 | 没看懂 |
| :---: | :---: | :---: | :---: |
| [![收到](docs/examples/nod.gif)](docs/examples/nod.gif) | [![交给我](docs/examples/wink.gif)](docs/examples/wink.gif) | [![搞定](docs/examples/happy.gif)](docs/examples/happy.gif) | [![没看懂](docs/examples/puzzle.gif)](docs/examples/puzzle.gif) |
| Nod | Wink | Happy | Confused |

## 快速开始

需要 [Node.js 22+](https://nodejs.org/)、现代浏览器和能执行本地命令的 AI 智能体。

**1. 在项目目录下安装技能**

```bash
npx skills add javaon0120/bot-avatar-lab
```

在终端中按提示选择 **Project**（当前项目）或 **Global**（全局）。**Universal** 已包含 Codex、Cursor、OpenCode 和 Gemini CLI。需要 Claude Code 等其他工具时，按空格勾选，回车确认。

[下载 v1.9.0](https://github.com/javaon0120/bot-avatar-lab/releases/tag/v1.9.0) · [OpenCode ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/Bot-Avatar-Lab-v1.9.0.zip) · [Plugin ZIP](https://github.com/javaon0120/bot-avatar-lab/releases/download/v1.9.0/avatar-animator-plugin-v1.9.0.zip)

**2. 在该项目中新建对话，打开画布**

> 打开 Bot Avatar Lab，让我看到画布。

如果浏览器没有自动打开，请访问 AI 返回的本地网址。

**3. 在同一对话里创作第一个动作**

> 让橙色水滴抬头看，眨两次眼，然后开心地轻轻跳一下。把动作保存为 Hello，循环播放。

## 文档

[技能说明（英文）](skills/avatar-animator/SKILL.md) · [中文使用指南](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/bot-avatar-lab/avatar-animator) · [报告问题](https://github.com/javaon0120/bot-avatar-lab/issues)

<details>
<summary>兼容的客户端与本地设置</summary>

智能体需要能加载技能，并在浏览器所在的电脑上运行 Node.js 命令。连接 `persona` MCP 服务后可直接调用工具。OpenCode 的独立插件还提供 `/avatar` 命令。在左上角新建或切换项目，修改会自动保存到本机。AI 请求的画布设置和预览可能会进入当前对话。

</details>

<details>
<summary>导出格式与浏览器支持</summary>

| 用途 | 在 Export 中选择 |
| --- | --- |
| 静态图 | **PNG** 保存透明背景的当前帧，**SVG** 将当前姿态导出为可编辑路径。 |
| 动画 | **GIF** 循环播放，**MP4** 导出视频，两者均为白底。**WebM** 保留透明背景。 |
| 互动角色 | 选择 **Web SDK** 或 **React**，打开 `index.html` 离线预览，再将应用状态关联到 `idle`、`think`、`nod` 等动作。 |
| 项目备份 | **JSON** 保存角色设置和自定义动作。 |

视频导出取决于浏览器可用的编码器。

</details>

<details>
<summary>可以不用 AI 试用吗？</summary>

```bash
git clone https://github.com/javaon0120/bot-avatar-lab.git
cd bot-avatar-lab
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

打开终端显示的网址，在画布下方选择 **Thinking**。

</details>

<details>
<summary>什么样的 SVG 效果最好？</summary>

使用透明背景的单一轮廓，在中心附近留出放眼睛的空间。可以参考 [sprout.svg](docs/assets/guide/sprout.svg)。

</details>

**许可证** — 仓库目前未声明适用于整个项目的许可证。依赖项请参阅[第三方声明](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt)。
