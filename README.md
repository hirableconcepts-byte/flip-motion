# Flip Motion

A frame-by-frame 2D animation studio that runs in the browser. No build step: open `index.html` from any web server.

- `index.html` – the interface
- `app.js` – drawing, timeline, playback, importing, saving, export
- `examples.js` – example animation code
- `mp4-muxer.js` – MP4 packaging (mp4-muxer 5.2.1, MIT licence)

## Project format

A project holds `w`, `h`, `fps`, `layers` and `order` (the list of drawing ids). Each drawing has `h` (how many frames it is held) and `d` (strokes by layer id).

| Stroke | Meaning |
| --- | --- |
| `{k:'b',c,w,p}` | Ink brush. `p` is x, y, thickness, repeated |
| `{k:'p',c,w,p}` | Pencil |
| `{k:'e',w,p}` | Eraser |
| `{k:'s',f,c,w,r}` | Filled shape. `r` is a list of rings of x, y |
| `{k:'i',a,x,y,w,h}` | Picture |

The drawing id `still` holds the layers that stay the same behind every drawing.

## Movie box
The first screen. One box for the whole story, character pictures, Run. `cine/studio.js` is built from plain source kept beside the film project; `cine/voice.js` with `vm*.js`, `vs0.js`, `vw0.js` is the voice maker (Kokoro, runs in the page). Finished steps are kept on the phone and in the page's storage (`movies/`, `runs/`).

## On its own
Opened from any web address, Flip Motion needs nothing else: `reader` plans the shots, `look` studies the picture, voices and film are made on the device. `sw.js` keeps it on the phone.

## New 3D person
`fresh.html` sends one picture to the public TRELLIS.2 page on Hugging Face and shows the 3D person that comes back. Source: `src/fresh.src.js`. Each user saves a free Hugging Face key on their own device. The result has no bones yet.
