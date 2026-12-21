# Motion reference

Use this reference before calling `save_expression`, `save_motion`, or `edit_keyframe`. Example projects are in `examples/`.

## Expressions

Set `apply:false` to save an expression in the library without applying it immediately.

```json
{
  "id": "user_soft",
  "label": "Soft smile",
  "apply": false,
  "values": {
    "tiltL": 86,
    "tiltR": 86,
    "bendL": 0.25,
    "bendR": 0.25,
    "widthL": 0.82,
    "widthR": 0.82
  }
}
```

## Motions

This example uses the built-in `nod` clip for the body while keyframes control the gaze and eyes separately.

```json
{
  "id": "user_hello",
  "label": "Glad to see you",
  "durationMs": 2800,
  "loop": false,
  "clips": [
    { "motion": "nod", "atMs": 680, "durationMs": 1320 }
  ],
  "keyframes": [
    { "atMs": 0, "expression": "neutral" },
    { "atMs": 200, "ease": "out", "values": { "lookX": -0.55, "lookY": 0.35 } },
    { "atMs": 440, "values": { "shift": -18 } },
    { "atMs": 650, "expression": "closed" },
    { "atMs": 790, "expression": "user_soft" },
    { "atMs": 1520, "expression": "user_soft", "values": { "lookX": -0.55, "lookY": 0.35 } },
    { "atMs": 2200, "expression": "neutral", "values": { "shift": 0, "lookX": 0, "lookY": 0 } }
  ]
}
```

### Timing

- `durationMs` is 100–60000 ms. Keyframes must have strictly increasing `atMs` values, with values at the same time in one frame. A motion can have up to 256 keyframes.
- `clips` can contain up to 32 time-ordered, non-overlapping built-in motions. Clips and keyframes can be combined or used alone.
- A successful save plays immediately unless `play:false` is set.
- Each property interpolates independently. Missing start or end values return to the base pose. To hold a pose, repeat the same value at two times.
- `ease` controls the entry into that frame: `smooth`, `linear`, `in`, `out`, or `hold`.
- `expression` transitions the full eye shape. `values` on the same frame take precedence. Changing only `lookX` doesn't affect other tracks.

### Transform and appearance fields

- `yaw`, `pitch`, and `roll` are absolute angles. `turn` adds extra rotation; for a full spin, go from 0 to 360 and hold 360 on the last frame.
- `scale` uses 1 as original size. `stretch` is a vertical scale multiplier.
- `shift` and `lift` move right and up on the 900-unit canvas. `lookX` and `lookY` range from -1 to 1, positive to the right and up.

### Eye fields

- `blink`, `smile`, and `squint` range from 0 to 1.
- `tiltL` and `tiltR` are the angle of each eye from vertical to horizontal, within ±90°. Horizontal eyes with positive or negative `bendL` and `bendR` make a smile arc or droop.
- `widthL` and `widthR`, and `lengthL` and `lengthR`, are scale multipliers. `upL` and `upR`, and `outL` and `outR`, are small offsets. `closeL` and `closeR` control closure separately.
- Left and right are separate keys, such as `tiltL` and `tiltR`.

### Editing keyframes

- `edit_keyframe` adds or merges properties at `atMs`.
- Use `moveToMs` to move a keyframe, `remove:true` to delete the whole frame, and `clear:["roll"]` to remove one property.
- To change the total duration, add clips, or move several frames together, read the full definition, edit it, and save it again with the same ID.
- Built-in motions can be placed in a new timeline and combined with keyframes.

Motion and expression files contain data only.
