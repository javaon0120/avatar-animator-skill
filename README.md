# Avatar Animator

**Turn a simple SVG into an animated mascot you can direct by chatting with your AI agent.**

Give it a flat or plush look, describe how it should move, then preview the result in a local browser studio. Export a video for your launch or a React component for your app.

[Try it in your project ↓](#quick-start)

![The same orange mascot in flat and plush styles dozes off, then wakes with a start.](docs/assets/flat-and-plush.gif)

*Same character, same motion. Flat on the left, plush on the right.*

## Quick start

You’ll need Node.js 22+, a modern browser, and an agent that can run local commands. No separate `npm install` is needed.

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator
```

Open a new session in the project where you installed the skill and ask:

> Open Avatar Animator. Make the character orange and plush, then play Doze on a loop.

Open the canvas link if it doesn’t open automatically. You’ll see the mascot drift off and wake up. To make your own motion, try: “Look up-left, pause, then smile and nod.”

<details>
<summary>Try the studio without an AI agent</summary>

```bash
git clone https://github.com/javaon0120/avatar-animator-skill.git
cd avatar-animator-skill
node skills/avatar-animator/persona-mcp/server.mjs --ensure
```

Open the printed URL in your browser and select **Thinking** in the motion bar.

</details>

## From SVG to mascot

- **Make it yours.** Pick a built-in shape or import a transparent SVG silhouette. Change the color, eyes, and material without starting over.
- **Give it something to do.** Start with a built-in motion, or describe a new one and refine it on the canvas. This is a character animator, not a general-purpose SVG timeline editor.
- **Put it in your project.** Export PNG or SVG for still assets, or GIF, MP4, or WebM for motion. Use the Web SDK or React export to make your mascot respond to states like idle or thinking. Export JSON to keep editing later. Video support depends on your browser’s encoders.

<details>
<summary>See the studio</summary>

![Avatar Animator’s browser studio, with shape and color controls and a row of motion presets.](docs/assets/canvas.png)

</details>

## Project notes

This repository distributes the **v1.8.1** skill bundle. The studio runs locally, and drafts are stored in your browser. When you use an AI agent, the canvas state and previews it requests can enter that session.

[View on skills.sh](https://skills.sh/javaon0120/avatar-animator-skill/avatar-animator) · [Agent instructions](skills/avatar-animator/SKILL.md) · [Detailed guide (中文)](skills/avatar-animator/README.md) · [Report an issue](https://github.com/javaon0120/avatar-animator-skill/issues)

[Third-party notices](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt) cover bundled dependencies and assets. This repository does not currently declare a project-wide license.
