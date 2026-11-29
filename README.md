# Remix Studio

A browser-based prototype for planning new edits to footage you own or have permission to use.

## What works in this prototype

- Select or drag in a local video for in-browser playback and metadata.
- Confirm edit rights before creating an edit-plan draft.
- Write a direction for a new scene and create multiple saved storyboard drafts.
- Preview caption ideas over the video.
- Download a text edit brief.
- Keep draft history in this browser's local storage. The source video is not uploaded.

## Prototype limits

This front end creates an edit plan and visual storyboard card. It does **not** remove captions, emojis, or text from the video, generate replacement footage, or export a rendered video. Those features need a connected video-editing / generative service. The interface marks these steps as plan-only until such a service is connected.

Use only footage you own or have permission to edit. Changing a clip does not change ownership of its source.

## Run

Open `index.html` in a modern browser. The page uses a Google Font; the main interface works without it.
