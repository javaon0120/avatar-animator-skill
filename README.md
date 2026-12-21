<div align="center">

# Avatar Animator

**Create, animate, and export expressive SVG characters by talking to your AI agent.**

Shape a character, give it a personality, and turn a simple idea into a looping motion — without learning animation software.

[![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-339933)](#requirements)
[![Agent Skill](https://img.shields.io/badge/Agent-Skill-111111)](#how-it-works)
[![skills.sh](https://img.shields.io/badge/skills.sh-Listed-black)](https://skills.sh/javaon0120/avatar-animator-skill/avatar-animator)

<img src="docs/assets/plush-demo.gif" width="400" alt="A plush orange character peeks, blinks, dozes off, and wakes up">

*Peek, blink, doze, wake — made in one session.*

</div>

## What is Avatar Animator?

Avatar Animator is an **AI-native animation studio for tiny SVG characters**.

Instead of learning a timeline from scratch, you describe what you want in plain language — "make it orange and plush", "look left, pause, then nod" — and your agent handles the canvas. You can refine the character visually, scrub through the motion, and export it as ready-to-use assets.

It works as a standard Agent Skill (`SKILL.md`) and runs locally in your browser. The character editor, animation canvas, and export pipeline are all in one package.

## What you can do

- **Start from any shape** — Use a built-in shape or bring your own transparent SVG.
- **Make it feel alive** — Switch between flat and plush materials, and adjust color, eyes, fur, shading, and proportions.
- **Direct motion by conversation** — Peeks, nods, blinks, dozes, wake-ups, or your own keyframed performances.
- **Reuse a consistent personality** — Save expressions, motions, and project versions you can revisit.
- **Ship the result** — Export images, videos, a Web SDK, a React component, or raw project JSON.

## See the canvas

<img src="docs/assets/canvas.png" width="820" alt="The Avatar Animator canvas with a character in the center and motion options along the bottom">

Adjust the character by hand or ask your agent to change something specific. The studio runs locally in your browser, and drafts are saved in the browser.

## Quick start

### Requirements

- Node.js 22 or newer
- A modern browser on the same machine
- An agent that supports MCP tools or can run local commands, such as Claude Code, Codex, or OpenCode

### Install

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator
```

Then ask your agent:

> Open Avatar Animator. Make the character orange and plush, then create a motion where it looks left, gets sleepy, falls asleep, and wakes up with a start. Call it "Doze and Wake".

Your agent will start the local editor and open the canvas in your browser.

<details>
<summary><strong>Prefer to run the studio directly?</strong></summary>

```bash
node skills/avatar-animator/persona-mcp/server.mjs --start
```

Runtime files are bundled, so no separate `npm install` is required.

</details>

## Export anywhere

| Format | What it's for |
|---|---|
| **PNG / SVG** | Static previews, illustrations, and favicons |
| **GIF / MP4 / WebM** | Demos, social posts, docs, and launch pages |
| **Web SDK / React** | Embedding a character in a product or agent UI |
| **JSON** | Saving, sharing, and editing the full project |

When you embed the result, map your app's state to a motion: `idle`, `think`, and `nod` are always available, and custom motions live in the exported project.

## How it works

Avatar Animator has two layers:

1. **A local visual studio** — shape, material, eyes, motions, keyframes, and export.
2. **An Agent Skill** — lets your agent operate the studio through natural language.

The Skill uses the `persona` MCP server when your client supports it, and falls back to the same API through local commands. Characters are plain SVG geometry, so everything stays editable and exportable.

## Good to know

- The editor runs locally, and draft state is saved in the browser.
- Direct SVG import uses transparency to extract a clean silhouette.
- Video export depends on the browser's supported encoders.
- Full setup and manual workflow: [`skills/avatar-animator/README.md`](skills/avatar-animator/README.md).
- Agent instructions: [`skills/avatar-animator/SKILL.md`](skills/avatar-animator/SKILL.md) and [`references/motion-reference.md`](skills/avatar-animator/references/motion-reference.md).

## Contributing

Ideas, bug reports, and new character examples are welcome. If Avatar Animator helps you make something, open an issue or share what you built — it helps this project grow.

## Third-party notices

The package includes third-party components and assets. See [`THIRD-PARTY.txt`](skills/avatar-animator/persona-mcp/THIRD-PARTY.txt) for details.
