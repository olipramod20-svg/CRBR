# Clean Cut

A simple browser-based video exporter for clips you own or have permission to edit.

## What it does

- Loads a local video file for preview.
- Exports a new video without adding captions, emojis, graphics, or replacement images.
- Leaves separate subtitle tracks out of the canvas-rendered export.
- Keeps the original audio when the browser supports audio capture.
- Processes the video in the browser; the selected file is not uploaded.

## Important limitation

Words, subtitles, emojis, and stickers baked into the picture remain in the exported video. Removing those pixels cleanly requires a dedicated video-restoration model; this app does not claim to do that.

## Use

1. Open `index.html` in a recent desktop browser.
2. Select a video and confirm you own it or have permission to edit it.
3. Press **Export clean video** to download the new file.

The output is WebM in browsers that support MediaRecorder WebM export; some browsers may offer MP4. Large clips use browser memory and can take a while to export.
