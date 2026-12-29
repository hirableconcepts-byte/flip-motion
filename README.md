# Flip Motion
Upload your pictures, write the story, press Generate, and get a 3D cartoon movie. Everything is made in the browser, on the phone. By Hirable Concepts.

- `index.html`, `shell.js`, `tilt.js`: the first screen, ready at once. It turns when the phone tilts.
- `cine/studio.js`: the 3D movie studio. The other files in `cine/` are people, clothes, sounds, voices and the picture reader, fetched when needed.
- `cine/gen.js`: sends one cut-out person to the public TRELLIS.2 page on Hugging Face and brings back a new 3D person. The studio then gives that person bones, hands, a talking mouth and blinking eyes. Each user saves a free Hugging Face key on their own device.
- Places are built from the words of the story. A picture of a place is only needed when the scene must happen in that exact place.
- `cine/LICENSES.txt`, `mp4-muxer-LICENSE`: licences of the parts used.
