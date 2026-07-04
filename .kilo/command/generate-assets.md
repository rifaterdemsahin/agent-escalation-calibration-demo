# /generate-assets Command

Generate SVG + narration + MP3 via Gemini

Usage: `/generate-assets "<topic>"`

1. Start Flask server on port 5177
2. POST /api/generate/infographic → generated-assets/infographic.svg
3. POST /api/generate/audio → generated-assets/narration.txt
4. macOS `say` + ffmpeg → generated-assets/narration.mp3
5. Save prompt records to generated-assets/prompts/
