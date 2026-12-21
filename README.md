# Avatar Animator Skill

Create and animate expressive SVG characters with your AI agent. Shape a character, switch its material, design expressions and motion, then export images, videos, a Web SDK, a React component, or project data.

## Install

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator
```

Or install it globally:

```bash
npx skills add javaon0120/avatar-animator-skill --skill avatar-animator -g
```

## Requirements

- Node.js 22 or newer
- A modern browser on the same machine
- An MCP-capable client, or an AI client that can run local commands

## Usage

After installing, ask your agent to open Avatar Animator, for example:

> Open Avatar Animator and make the character purple plush with short fur.

Or create a motion:

> Make the character glance up-left, pause, then smile and nod. Call it "Hello".

The canvas opens in your browser. Changes are saved locally, and you can export the result from the Export panel.

See [`skills/avatar-animator/README.md`](skills/avatar-animator/README.md) for setup details and [`skills/avatar-animator/SKILL.md`](skills/avatar-animator/SKILL.md) for the agent instructions.

## License and notices

The package includes third-party notices and dependencies; see `skills/avatar-animator/persona-mcp/THIRD-PARTY.txt`.
