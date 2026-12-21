<p align="center">
  <img src="skills/avatar-animator/persona-mcp/assets/drop.svg" width="72" height="72" alt="" />
</p>

<h1 align="center">Avatar Animator</h1>

<p align="center"><strong>Turn an SVG into an animated mascot. Tell your AI agent how it should move.</strong></p>

<p align="center">
  <a href="https://cdn.jsdelivr.net/gh/javaon0120/avatar-animator-skill@643a5f366acdf8422a11bea714b095e6e94e6bf6/docs/assets/avatar-animator-demo.mp4"><img src="docs/assets/avatar-animator-preview.webp" width="960" alt="Watch the Avatar Animator demo: a character changes shape, performs a custom nod, and appears in a chat interface." /></a>
</p>

<p align="center"><a href="https://cdn.jsdelivr.net/gh/javaon0120/avatar-animator-skill@643a5f366acdf8422a11bea714b095e6e94e6bf6/docs/assets/avatar-animator-demo.mp4">Watch the full demo · 43 sec</a></p>

## 01 · Play a motion

See how the same mascot listens, thinks, smiles, or spins. Pick a motion from the bar below the canvas to preview it. Start with **Idle**, **Listening**, or **Thinking** if you’re designing a character for an AI interface.

![The orange mascot switches between the Idle, Thinking, Listening, Happy, and Spin presets.](docs/assets/features/motion-presets.webp)

## 02 · Choose a character shape

Try a **drop, rounded square, triangle, circle, or octagon** right from the shape bar. Pick a color, then audition the same motion on a few silhouettes before committing to one.

![Five built-in characters rendered in Avatar Animator: drop, rounded square, triangle, circle, and octagon.](docs/assets/features/built-in-shapes.webp)

## 03 · Import your own SVG

Start with a logo, mascot, or shape you drew yourself. Drag a transparent SVG onto the canvas or use the **+** button to open it. Avatar Animator uses the file’s silhouette as the character’s body, so start with a clear outline rather than a detailed illustration.

![A cloud SVG is dragged into the studio and becomes an animated character, followed by heart, cat, and star silhouettes.](docs/assets/features/custom-svg.webp)

## 04 · Create and refine motion with AI

Describe a movement that isn’t in the preset library. Start with an intention, watch the result on the canvas, then ask your agent to adjust the timing, gaze, or expression without starting over.

> “Look down shyly, then give two happy nods.”  
> “Keep the nods, but hold the glance a little longer.”

![The product demo shows a prompt turning a simple nod into a custom shy nod for the purple Bloom character.](docs/assets/features/ai-direction.webp)

## 05 · Export the result

Choose what you want to take out of the studio: **PNG** for a frame, **SVG** for the outline, **GIF / MP4 / WebM** for a clip, or **JSON** to keep editing later. Use the **Web SDK** or **React** export to connect the mascot to states like idle, listening, and thinking in your own app. Video formats depend on your browser’s encoders.

![The Export panel switches between image, animation, and developer formats, including React.](docs/assets/features/export-options.webp)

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
