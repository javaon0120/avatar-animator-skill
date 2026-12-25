---
name: avatar-animator
description: Create and animate local SVG characters with Bot Avatar Lab. Use when the user wants to design or adjust a character's shape, material, colors, expressions, or motions, or export it as an image, video, Web SDK, or React component.
compatibility: Requires Node.js 22+ and a modern browser on the same machine. Works with MCP-capable clients or local commands.
metadata:
  version: "1.9.0"
---

# Bot Avatar Lab

Create your own bot avatar with Bot Avatar Lab. Use it to design a character, shape its expressions and motions, and export images, videos, or embeddable code.

When the user says "make it ...", work directly on the live canvas and look at the actual result. If they only ask how something works, answer without changing anything. Reply in the user's language.

## Opening the canvas

Use the `persona` MCP tools when they're connected. Without MCP, run commands from this skill folder, the one containing `SKILL.md`.

When the user asks to start, open the canvas, or invokes this skill on its own:

- If the session has a built-in browser, run `node persona-mcp/server.mjs --ensure`, open the returned URL in it, and verify the connection with `get_canvas`.
- Otherwise, call `start_studio({})` when MCP is connected, or run `node persona-mcp/server.mjs --start`. When you get `ready:true`, give the user the `url` as a clickable link. If `ready:false`, share the URL and explain why it failed.

Stop there unless the user also wants to change the character.

In OpenCode desktop, the plugin's `/avatar` command opens the canvas directly without a model request. When the skill is installed on its own, invoke it in natural language, or with `@avatar-animator` if your client supports that.

## Working on the canvas

With MCP connected, call the `persona` tools directly. Without MCP, use the same tools through the local server:

```sh
node persona-mcp/server.mjs --call get_canvas '{}'
node persona-mcp/server.mjs --call update_canvas '{"gaze":{"x":-0.6,"y":0.4},"motion":"nod"}'
node persona-mcp/server.mjs --call capture_canvas '{"motion":"nod","atMs":310}' > preview.png
```

JSON can be passed as an argument or read from stdin. If several canvases are open, the most recently active one receives the command. Use the URL returned by the launch command rather than assuming a port.

The initial project contains 17 built-in motions and three editable examples: Peek (`user_shy_turn`), Acknowledge (`user_got_it`), and Doze (`user_drowsy_startle`). Existing projects may have more, so check `get_canvas` for the actual `motions` list. A motion loops when selected and stops when clicked again. To play it the same way through the API, pass `loop:true`.

## Designing the character

Read the current canvas with `get_canvas` first, and change only what the user asked about. A fixed `expression` or `gaze` overrides a motion; set it to `auto` when the motion should control them. Keep a fixed gaze if the user wants to preserve it.

Use `update_canvas` to adjust the character:

- **Shape:** `flower`, `drop`, `circle`, `diamond`, `square`, `octagon`, or `triangle`, or pass a full `svg` string. If the user provides a file, read it and pass the entire SVG; transparent areas define a solid silhouette. Omit both when only changing a motion.
- **Color and material:** `color` uses `#RRGGBB`. `opacity`, `puff`, `depth`, and `bevel` range from 0 to 100; `eyeSize` from 35 to 130. `material` is `plush` or `flat`, and `furLength` ranges from 0 to 100. When changing material, keep the shape and color, preview front and turned views, and check the fur edge and eyes. Older projects default to `flat`.
- **Playback:** `motion` takes a motion ID from the canvas or a saved custom motion, with optional `loop` and `speed` from 0.25 to 3. Use `"stop"` to stop playback.

If an existing motion already does the job, play it directly. To create something new, use `save_expression` for a new eye expression and `save_motion` for a choreographed performance. Give each a readable `label` and a stable lowercase ID starting with `user_`. Saving the same ID replaces the existing definition, so read it with `get_design({id})` first. `get_design` also shows the saved catalog and parameter ranges.

Before writing a new expression or motion, read [Motion reference](references/motion-reference.md) for keyframe fields and examples.

## Character direction

Keep the character's personality in mind. To make it look at something, move the eyes for 100–200 ms before turning the body, so the viewer can follow. While resting, blink and keep looking at the same spot. Shyness can use a small shrink and sink; a slow start works well for peeking out, and a slight anticipation before a turn feels more natural. Use these as starting points, then adjust based on the user's feedback.

Keep both eyes symmetrical in normal states. Use asymmetric eyes only when the user asks for a playful, one-eyed, or confused look.

## Reviewing and exporting

After creating or editing a motion, capture key poses with `capture_canvas({motion,atMs})`: the extremes, expression changes, jumps, and landings. Use `seek_motion` when the user wants to inspect a paused frame. Play the finished motion when done. Check for clipped eyes, movement direction, and seams; for subtle changes, compare two moments before and after the change.

To compare A/B versions, save the original first with `project({action:"save",label:"Original"})` (use another label if it already exists). Save each variant separately. Use `project` with `list` and `load` to revisit versions of the current project. Use the top-left project menu to create, rename, or switch projects. Projects autosave to local disk. Export JSON for a portable backup. SVG exports editable paths for the current pose, not the original input file.

In the Export panel, choose PNG, SVG, GIF, MP4, WebM, Web SDK, React, or JSON, then click Export. Video formats depend on the browser's encoders. Web SDK and React packages include a double-click `index.html`, the player, the project data, and `README.md`. For React, keep the whole `Avatar` folder. Before playing, read `motions[].id` from the exported `bot.persona.json` or check `bot.motions`; don't assume a custom motion exists. `idle`, `think`, and `nod` are always available. The app maps its UI states to these motions.

Only describe what you actually saw. Tell the user where the files are and what still needs verification.
