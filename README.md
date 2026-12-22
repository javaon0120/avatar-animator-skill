<p align="center"><img src="skills/avatar-animator/persona-mcp/assets/drop.svg" width="64" height="64" alt=""></p>

<h1 align="center">Avatar Animator</h1>

<p align="center">
  <strong>Bring your SVG characters to life with AI.</strong>
</p>

<p align="center"><sub><strong>English</strong> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.pt-BR.md">Português</a> · <a href="README.ru.md">Русский</a></sub></p>

<p align="center">
  <a href="#getting-started">Install the skill</a> ·
  <a href="#features">Features</a> ·
  <a href="#use-cases">Use cases</a> ·
  <a href="#documentation">Docs</a>
</p>

![A purple square winks, a green sprout bounces, and an orange drop tilts its head.](docs/assets/guide/hello.webp)

## Overview

Avatar Animator is a skill for AI agents that turns a simple SVG into an animated character. Designers can try out expressions and gestures in a local browser, then fine-tune the gaze, timing, and pauses by describing what should change.

Export a clip for a prototype, or use React or the Web SDK to make the character respond to events in your app, such as a voice assistant switching from listening to speaking.

https://github.com/user-attachments/assets/efe16f76-83d3-45d9-9676-c7d6b15fa777

## Features

### Make it yours

Start with one of five shapes in the toolbar or import your own SVG. Choose a color and drag the character to see how it looks from different angles.

![The five shapes in the toolbar shown in different colors. Orange drop, purple square, yellow triangle, blue circle, and pink octagon.](docs/assets/guide/shapes.png)

To try the sprout, save [sprout.svg](docs/assets/guide/sprout.svg), click **+**, and open the file. Set the color to `#25BD88` and play **Happy**.

![The original sprout silhouette, the imported character with eyes, and its smiling Happy pose.](docs/assets/guide/import.png)

### 17 motion and expression presets, ready to play

A curious tilt, a playful wink, a little jump for joy. Each preset pairs eye movement and expression with body language, so your SVG character can react in a single click.

![Listening, Thinking, Speaking](docs/assets/guide/presets-listen-think-talk.webp)

![Idle, Working, Look Around](docs/assets/guide/presets-idle-work-look.webp)

![Blink, Wink, Nod](docs/assets/guide/presets-blink-wink-nod.webp)

![Curious, Skeptical, Confused](docs/assets/guide/presets-curious-doubt-puzzle.webp)

![Bounce, Spin, Happy](docs/assets/guide/presets-jump-spin-happy.webp)

![Shake Head, Surprised](docs/assets/guide/presets-shake-surprise.webp)

### Can’t find the right motion? Create it with AI.

Describe a gesture in the chat on the left and watch it play on the canvas. Want a more deliberate glance? Ask the agent to hold the turn for half a second longer.

![Illustrated OpenCode chat and canvas — Look left, eyes first. Turn back and give a gentle nod. Hold the turn for 0.5s longer.](docs/assets/guide/agent-en.webp)

<p align="center"><sub>Illustrated OpenCode chat and canvas</sub></p>

<details>
<summary>Copy both prompts and try it yourself</summary>

**01 · Quick glance**

> Create a two-second loop called Quick glance. Look left with the eyes first, then turn the head. Come back to center and nod once. Play it on the current character.

**02 · Long glance**

> Save a second version called Long glance. Hold the turn for half a second longer. Keep the nod at the same speed and shorten the rest at the end.

To reproduce the comparison, give your agent the [Quick glance](docs/assets/guide/quick-glance.json) and [Long glance](docs/assets/guide/long-glance.json) keyframes and ask it to save each with `save_motion`.

</details>

#### Compatible AI agents

- **[OpenCode](https://opencode.ai/docs/skills/)** — Tested on desktop. The separate plugin adds `/avatar` to open the canvas.
- **[Codex](https://developers.openai.com/codex/skills/) · [Claude Code](https://code.claude.com/docs/en/skills) · [Cursor](https://cursor.com/docs/context/skills) · [Gemini CLI](https://geminicli.com/docs/cli/skills/)** — Install the skill and allow local Node.js commands.

### Export anywhere

Export a loop for a prototype or bring the character into your app with **React** or the **Web SDK**. Both packages include an offline preview and a player that runs independently of the studio.

<p align="center"><img src="docs/assets/guide/export.png" width="740" alt="The sprout in the local studio with Export open and a transparent 1024 × 1024 PNG selected."></p>

## Use cases

**Show when a voice assistant is listening.** Connect your app’s conversation states to the exported player. While the microphone is open, play `listen`. Switch to `think` when the user finishes, then play `talk` while the reply is audible. Return to `idle` when playback ends.

| Where | Try this |
| --- | --- |
| Interactive website | Have the mascot peek out when a visitor opens the help panel and nod when they submit a question. |
| Product feedback | Play **Working** while a file uploads, **Happy** on success, or **Confused** alongside a retry message. |
| Stickers and social posts | Export a wink as a looping GIF or add a short MP4 reaction to a product announcement. |

## Getting started

You’ll need [Node.js 22+](https://nodejs.org/), a modern browser, and an AI agent that can run local commands.

**1. Install the skill** from your project directory.

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator
```

**2. Open the canvas** in a new agent session in that project.

> Open Avatar Animator and show me the canvas.

If the browser doesn’t open automatically, follow the local URL your agent returns.

**3. Make your first gesture.** Paste this into the same session.

> Make the orange drop look up, blink twice, then give a small happy bounce. Save it as Hello and play it on a loop.

## Documentation

[Skill reference](skills/avatar-animator/SKILL.md) · [中文指南](skills/avatar-animator/README.md) · [skills.sh](https://skills.sh/javaon0120/avatar-animator-skill/avatar-animator) · [Report an issue](https://github.com/javaon0120/avatar-animator-skill/issues)

<details>
<summary>Compatible clients and local setup</summary>

Use an agent that can load the skill and run Node.js commands on the same machine as your browser. Clients with the `persona` MCP server connected can call its tools directly. In OpenCode, the separate plugin also provides the `/avatar` command.

The studio saves drafts in your browser. When you work with an agent, canvas settings and previews it requests can enter that session.

</details>

<details>
<summary>Export formats and browser support</summary>

| What you need | Choose in Export |
| --- | --- |
| A still image | **PNG** for the current frame with transparency, **SVG** for the original outline |
| A moving sticker or clip | **GIF** for a loop or **MP4** for video, both on white. **WebM** keeps transparency. |
| A mascot that responds to your app | **Web SDK** or **React**. Open the included `index.html` to preview it offline, then map your app’s states to motions such as `idle`, `think`, and `nod`. |
| A copy of the project | **JSON** for the character settings and custom motions |

Video export depends on the encoders available in your browser.

</details>

<details>
<summary>Can I try the studio without an AI agent?</summary>

```bash
git clone https://github.com/javaon0120/avatar-animator-skill.git
cd avatar-animator-skill
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

Open the printed URL and select **Thinking** below the canvas.

</details>

<details>
<summary>What kind of SVG works best?</summary>

Use a single silhouette on a transparent background. Leave room near the center for the eyes. The [sprout example](docs/assets/guide/sprout.svg) shows how much detail the outline needs.

</details>

**License** — This repository does not currently declare a project-wide license. See [third-party notices](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt) for bundled dependencies.
