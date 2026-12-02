# Build notes

What worked, and what broke, when building the class example.

## Structure

- One `index.html`. three.js and its add-ons come from a CDN through an import map.
- A `<canvas>` fixed to the screen holds the 3D scene.
- `<section>` elements only provide scroll length. The text inside them is positioned in one fixed place, and a class decides which block is showing.
- An array of keyframes, one object per stop, holds every number that changes: camera target and distance, turn, how far parts are separated, light, which extras show. A function finds the scroll position between two stops and blends the numbers, and a small amount of smoothing follows the scroll.
- Serve the folder with `python3 -m http.server`. Reading an image into a canvas fails when the page is opened as a file.

## Getting an object into 3D

- A `.glb` model: load it with GLTFLoader. This is the best result.
- A flat object from the student's own front and back views (renders, drawings or prototype photos on a plain white background): find the silhouette by flood-filling the white background from the border, measure every pixel's distance to the edge, and raise the surface by that distance so edges are rounded and the middle is full. Use the images themselves as the surface colour. Different parts of the object can be given different roundness by row.
- Keep the object's material close to the image. Full mirror reflection on top of a photographed highlight looks doubled and muddy.
- Thin flexible parts (chain, cord) are built in code as many small repeated links along a curve.

## Framing

- Give text a column and give the object the rest of the screen. Each frame, measure the object's box on screen, pull the camera back if it is wider than its region, then centre it there. This is what guarantees text and object never overlap.
- Measure the object in its resting pose. If you measure it while it is swinging, the camera follows the swing and cancels it.
- On phones, text sits under the object. Put a band of the background colour behind the text so the object is cut off cleanly rather than running through the words.

## Explaining parts

- Separate parts sideways, facing the camera. Turning a flat or relief object to show depth exposes its weakest side.
- Step through parts with scroll. For the active part: move the camera to it, blur and dim everything outside its box, and attach one label on a short line.
- Place the label by trying positions around the part and taking the first that touches nothing. Hide it rather than let it overlap.
- While a part label is showing, the text column is empty.

## Interaction

- Decide which presses are a gesture on the product and which are play. A still press can be the product's gesture; a moving press can be a drag.
- For anything that hangs, use a pendulum: an angle, a speed, a pull back to centre and some damping. Let a second, faster pendulum hang from the first for a part that swings on the end.
- Scale pushes and pulls to the screen so the object follows the cursor at any zoom, and cap the swing so it cannot reach the text.
- Respect the reduced-motion setting: skip auto-playing loops and smoothing.

## Text

- Split headings into their real lines after fonts load, so each line can be revealed separately and headings can be balanced. Do it again when the window resizes.
- Clear the outgoing text before the incoming text arrives. Two blocks on screen at once reads as a bug.

## Things that went wrong

- A `while` loop searching for an edge ran forever when a row was empty and froze the tab. Always bound searches.
- A label's measured width was smaller than its visible text because of a no-wrap rule, so labels collided. Measure what is actually drawn.
- Pushing a few megabytes of images to GitHub over HTTPS failed until `git config http.postBuffer` was raised.
- A browser window that is maximised may refuse to resize. Test phone width in a narrow frame instead.
