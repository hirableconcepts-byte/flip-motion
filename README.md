# Flip Motion
Upload your pictures, write the story, press Generate, and get a 3D cartoon movie. Everything is made in the browser, on the phone. By Hirable Concepts.

- `index.html`, `shell.js`, `tilt.js`: the first screen, ready at once. It turns when the phone tilts.
- `cine/studio.js`: the 3D movie studio. The other files in `cine/` are people, clothes, sounds, voices and the picture reader, fetched when needed.
- `fresh.html`, `fresh.js` (source in `src/`): sends one picture to the public TRELLIS.2 page on Hugging Face and shows the 3D person that comes back. Each user saves a free Hugging Face key on their own device. The result has no bones yet.
- `cine/LICENSES.txt`, `mp4-muxer-LICENSE`: licences of the parts used.
