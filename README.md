# Remix Studio

A browser-based video editor prototype for source videos you own or have permission to edit.

## Real editing available

- Select a local video and preview it in your browser.
- Apply four color looks: natural polish, warm cinematic, clean and vivid, and golden hour.
- Add a photo or video clip you provide as a full-frame replacement visual for a chosen time range.
- Add a caption overlay and choose a caption style.
- Export an edited `.webm` video from the browser. The original audio is included when the browser supports it.
- Choose vertical, square, or widescreen output.
- Save multiple edit-plan drafts and download a text brief.

The export is rendered locally in the browser; the source clip is not uploaded. For best compatibility, use a recent desktop Chrome or Edge browser. Large videos may take time and memory to render.

## Not connected yet

Prompt-based AI video generation and automatic removal of text or stickers baked into frames need a video AI service. This project does not currently generate new AI scenes or erase baked-in text. A replacement scene can be added now by choosing your own photo or clip and setting its start/end time.

## Use

1. Open `index.html` in a modern browser.
2. Choose a video and confirm that you own it or have permission to edit it.
3. Select a look, optionally add a replacement photo/clip, and set its time range.
4. Add a caption if you want it burned into the result.
5. Press **Export video** to download the edited WebM.

Camera or cloud upload is not used. The selected source and replacement media are processed locally in the browser.
