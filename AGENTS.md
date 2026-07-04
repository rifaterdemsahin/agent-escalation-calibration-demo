# Agent Escalation Calibration Demo — AGENTS.md

## Kilo Commands & Agents

This project uses Kilo commands and agents for asset generation and video rendering.

### Commands

| Command | File | Purpose |
|---------|------|---------|
| `/pipeline "<topic>"` | `.kilo/command/pipeline.md` | Full pipeline: generate assets + render all videos |
| `/render [scene]` | `.kilo/command/render.md` | Render-only: render Remotion MP4s from existing assets |
| `/generate-assets "<topic>"` | `.kilo/command/generate-assets.md` | Generate SVG + narration + MP3 via Gemini |
| `/serve` | `.kilo/command/serve.md` | Start Flask dev server (port 5177) |

### Agents

| Agent | File | Specializes in |
|-------|------|---------------|
| `remotion-dev` | `.kilo/agent/remotion-dev.md` | Remotion composition development, debugging, scene creation |
| `infographic-builder` | `.kilo/agent/infographic-builder.md` | SVG infographic generation, narration scripts, API calls |

### Asset Generation Workflow

1. Record the input prompt used for generation alongside the generated assets (`generated-assets/prompts/`)
2. Commit all changes with a descriptive message including the prompt context
3. Push to origin

### Remotion Video Pipeline

- `cd remotion && npm run render:all` — render all scenes to `remotion/exports/`
- `cd remotion && npm run render:scene1` — render scene 1 only
- Each composition accepts `svgData` (SVG markup as data URI `<Img>`), `audioSrc` (MP3 for `<Audio>`), `script` (text overlay)

### Embedding MP4s

After rendering, embed each MP4 with `<video controls>` in `index.html` and `README.md` after the corresponding section.
