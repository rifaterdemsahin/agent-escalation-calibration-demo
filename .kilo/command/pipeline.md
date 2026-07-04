# /pipeline Command

Full pipeline: generate assets + render all videos

Usage: `/pipeline "<topic>"`

Steps:
1. Start Flask server (server.py on port 5177)
2. Generate SVG infographic via POST /api/generate/infographic
3. Generate narration script via POST /api/generate/audio
4. Convert narration to MP3 via macOS `say` + ffmpeg
5. Render all Remotion videos to remotion/exports/
6. Save prompt records to generated-assets/prompts/
