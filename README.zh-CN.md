<p align="center"><img src="skills/avatar-animator/persona-mcp/assets/drop.svg" width="64" height="64" alt=""></p>

<h1 align="center">Avatar Animator</h1>

<p align="center">
  <a href="README.md">English</a> · <strong>简体中文</strong> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a><br>
  <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.ru.md">Русский</a>
</p>

<p align="center">
  <strong>用 AI 让你的 SVG 角色动起来。</strong><br>
  为设计师和开发者打造的 AI 技能。用几句话描述动作，在浏览器里预览，再通过 React 或 Web SDK 把角色接入你的应用。
</p>

<p align="center">
  <a href="#快速开始">快速开始</a> ·
  <a href="https://cdn.jsdelivr.net/gh/javaon0120/avatar-animator-skill@643a5f366acdf8422a11bea714b095e6e94e6bf6/docs/assets/avatar-animator-demo.mp4">观看演示</a> ·
  <a href="#核心功能">核心功能</a> ·
  <a href="#应用场景">应用场景</a> ·
  <a href="#文档">文档</a>
</p>

![紫色方块眨眼，绿色芽苗跳起，橙色水滴歪头。](docs/assets/guide/hello.webp)

## 效果展示

[**观看演示 · 0:43**](https://cdn.jsdelivr.net/gh/javaon0120/avatar-animator-skill@643a5f366acdf8422a11bea714b095e6e94e6bf6/docs/assets/avatar-animator-demo.mp4) — 从选择造型到设计专属动作，看看一个角色如何出现在聊天界面里。

同一株芽苗，三种反应。收到消息时跳一下，刷新时转一圈，任务完成时笑起来。

![同一株芽苗并排演示弹跳、旋转和微笑。](docs/assets/guide/motions.webp)

## 核心功能

### 设计角色造型

从工具栏的五种造型中选一个，或导入自己的 SVG。选好颜色，拖动角色就能从不同角度观察它。

![橙色水滴、紫色方块、黄色三角形、蓝色圆形和粉色八边形。](docs/assets/guide/shapes.png)

想试试这株芽苗？保存 [sprout.svg](docs/assets/guide/sprout.svg)，点击 **+** 打开文件，将颜色设为 `#25BD88`，再播放 **Happy**。

![芽苗从 SVG 轮廓变成有眼睛的角色，最后笑弯了眼。](docs/assets/guide/import.png)

### 赋予角色个性

在同一个角色上依次试试 **Listening**、**Thinking** 和 **Speaking**。看眼神与头部动作如何提示对话轮到谁了。画布下方有 **17 个内置动作**，还有 **Peek**、**Acknowledge** 和 **Doze** 三个可编辑的示例。

### 用 AI 创作动作

想让聊天助手注意到左侧的新消息，读完后点头回应？告诉 AI 先动眼睛，再转头，观众就能顺着视线看出角色在关注什么。

> 创建一个名为 Quick glance 的两秒循环动作。先向左看，再把头转过去。回到正面，点一下头。在当前角色上播放。

### 通过对话微调

如果角色还没读完就转回来了，可以请 AI 另存一个版本，方便对比。

> 把第二版保存为 Long glance。转头后多停半秒，保持点头速度不变，缩短结尾的停顿。

![左边的芽苗先点头，右边的多看了半秒才点头。](docs/assets/guide/timing.webp)

左边的芽苗点头时，右边的还在读消息。两个循环同时结束。

要复现图中的动作，把 [Quick glance](docs/assets/guide/quick-glance.json) 和 [Long glance](docs/assets/guide/long-glance.json) 的关键帧交给 AI，让它分别调用 `save_motion` 保存。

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
