<h1 align="center">Avatar Animator</h1>

<p align="center">
  <strong>Turn an SVG into an animated mascot with your AI agent.</strong><br>
  Describe a gesture, preview it in your browser, then export a clip or a React component.
</p>

<p align="center">
  <a href="#install-the-skill">Install the skill</a> ·
  <a href="https://cdn.jsdelivr.net/gh/javaon0120/avatar-animator-skill@643a5f366acdf8422a11bea714b095e6e94e6bf6/docs/assets/avatar-animator-demo.mp4">Watch the 43-second demo</a> ·
  <a href="skills/avatar-animator/README.md">中文指南</a>
</p>

![A purple square winks, a green sprout bounces, and an orange drop tilts its head.](docs/assets/guide/hello.webp)

## 01 · Try a motion

Pick a motion below the canvas. Click it again to stop. Try **Bounce** for a new message, **Spin** for a refresh, or **Happy** when a task finishes.

![The same sprout bounces, spins, and smiles side by side.](docs/assets/guide/motions.webp)

Start with any of **17 built-in motions**, including Listening, Thinking, and Speaking. A fresh project also includes three examples you can edit — Peek, Acknowledge, and Doze.

## 02 · Choose a shape and color

Select a shape at the top of the canvas, then pick a color below the character. Drag the character to check how its silhouette looks from another angle.

![The five shapes in the toolbar shown in different colors. Orange drop, purple square, yellow triangle, blue circle, and pink octagon.](docs/assets/guide/shapes.png)

## 03 · Bring your own SVG

Save [sprout.svg](docs/assets/guide/sprout.svg), click **+** in the shape bar, and open the file. Set the color to `#25BD88` and play **Happy** to recreate the last pose.

![The original sprout silhouette, the imported character with eyes, and its smiling Happy pose.](docs/assets/guide/import.png)

For your own mascot, use a single silhouette on a transparent background. Leave room near the center for the eyes.

## 04 · Direct the timing with your agent

Ask your agent to create a gesture on the current character.

> Make a two-second loop called Quick glance. Look left with the eyes first, then turn the head. Come back to center and nod once.

Watch the result, then change one detail.

> Save a second version called Long glance. Hold the turn for half a second longer. Keep the nod at the same speed and shorten the rest at the end.

![Two synchronized loops. The left sprout nods while the right sprout is still looking left, then the right one follows half a second later.](docs/assets/guide/timing.webp)

For the exact movements above, give your agent the [quick glance](docs/assets/guide/quick-glance.json) and [long glance](docs/assets/guide/long-glance.json) keyframes and ask it to save each with `save_motion`.

## 05 · Export a frame, a loop, or a component

<p align="center"><img src="docs/assets/guide/export.png" width="740" alt="The sprout in the local studio with Export open and a transparent 1024 × 1024 PNG selected."></p>

| What you need | Choose in Export |
| --- | --- |
| A still image | **PNG** for the current frame with transparency, **SVG** for the original outline |
| A moving sticker or clip | **GIF** for a loop or **MP4** for video, both on white. **WebM** keeps transparency. |
| A mascot that responds to your app | **Web SDK** or **React**. Open the included `index.html` to preview it offline, then map your app’s states to motions such as `idle`, `think`, and `nod`. |
| A copy of the project | **JSON** for the character settings and custom motions |

Video export depends on the encoders available in your browser.

## Install the skill

Use [Node.js 22+](https://nodejs.org/), a modern browser, and an AI agent that can run local commands. Run this from your project directory.

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator
```

Start a new agent session in that project and ask it to open the studio.

> Open Avatar Animator and play Thinking on a loop.

If the browser doesn’t open automatically, follow the local URL your agent returns.

<details>
<summary>Try the studio without an AI agent</summary>

```bash
git clone https://github.com/javaon0120/avatar-animator-skill.git
cd avatar-animator-skill
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

Open the printed URL and select **Thinking** below the canvas.

</details>

The studio saves drafts in your browser. When you work with an agent, canvas settings and previews it requests can enter that session.

[skills.sh](https://skills.sh/javaon0120/avatar-animator-skill/avatar-animator) · [Report an issue](https://github.com/javaon0120/avatar-animator-skill/issues) · [Third-party notices](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt)

This repository does not currently declare a project-wide license.
