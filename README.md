<p align="center">
  <img src="skills/avatar-animator/persona-mcp/assets/drop.svg" width="72" height="72" alt="" />
</p>

<h1 align="center">Avatar Animator</h1>

<p align="center"><strong>Turn an SVG into an animated mascot. Tell your AI agent how it should move.</strong></p>

<p align="center">
  <a href="https://cdn.jsdelivr.net/gh/javaon0120/avatar-animator-skill@643a5f366acdf8422a11bea714b095e6e94e6bf6/docs/assets/avatar-animator-demo.mp4"><img src="docs/assets/avatar-animator-preview.webp" width="960" alt="Watch the Avatar Animator demo: a character changes shape, performs a custom nod, and appears in a chat interface." /></a>
</p>

<p align="center"><a href="https://cdn.jsdelivr.net/gh/javaon0120/avatar-animator-skill@643a5f366acdf8422a11bea714b095e6e94e6bf6/docs/assets/avatar-animator-demo.mp4">Watch the full demo · 43 sec</a></p>

## What you can do

- **Play different motions.** Try Idle, Thinking, Listening, Happy, and Spin right on the canvas.
- **Pick a shape.** Start with a drop, circle, triangle, or another built-in shape. Change the color and try the same motion on a different character.
- **Bring your own SVG.** Drop in a transparent SVG silhouette, like a cloud, a heart, or your own mascot.
- **Direct it with AI.** Describe an expression or a new motion in plain English, watch it on the canvas, then refine it in the same conversation. Try: “Look down shyly, then give two happy nods.”
- **Export it for your project.** Save a PNG frame, the SVG silhouette, or an animated GIF, MP4, or WebM. Use the Web SDK or React export in your app, or save the project as JSON to edit it later. Video formats depend on your browser’s encoders.

## Install the skill

You’ll need **Node.js 22+**, a modern browser, and an AI agent that can run local commands.

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator
```

Open a new agent session in the project where you installed the skill and ask:

> Open Avatar Animator and play Thinking on a loop.

If the studio doesn’t open automatically, open the local URL your agent returns.

<details>
<summary>Try the studio without an AI agent</summary>

```bash
git clone https://github.com/javaon0120/avatar-animator-skill.git
cd avatar-animator-skill
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

Open the printed URL in your browser and select **Thinking**.

</details>

[skills.sh](https://skills.sh/javaon0120/avatar-animator-skill/avatar-animator) · [Detailed guide (中文)](skills/avatar-animator/README.md) · [Report an issue](https://github.com/javaon0120/avatar-animator-skill/issues)

The studio runs locally and saves drafts in your browser. When you use an agent, the canvas state and previews it requests can enter that session. See [third-party notices](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt). This repository does not currently declare a project-wide license.
