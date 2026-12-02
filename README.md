# ✨ Animated ASCII Portrait

Turn any photo into a **living portrait made of glowing ASCII characters**: it breathes,
blinks, follows your cursor with its eyes, and its hair blows in the wind, strand by strand.

Plain HTML + CSS + JavaScript on a `<canvas>`. No libraries, no build step, no install, and no
backend. Image processing happens in the browser. When deployed, the image files included in
the site are accessible to its visitors.

Follow [@pranjal.samaiya](https://www.instagram.com/pranjal.samaiya/) on Instagram for more builds like this.
Original project by [@aiwithaarzoo](https://github.com/aiwithaarzoo/animated-ASCII-portrait).

---

## 1. Try it in 30 seconds

1. Download this repo (**Code → Download ZIP**, then unzip) or `git clone` it.
2. Start a local web server in the folder and open **http://localhost:8000**:
   ```bash
   python3 -m http.server 8000
   ```
   (Or deploy the folder to any static host, such as GitHub Pages or Vercel.)
   Double-clicking `index.html` doesn't work for the photos in `data/`: browsers won't let a
   page opened as a file read a photo's pixels, so the page shows a message instead. Dropping a
   photo onto the page, or an embedded `my-portrait.js` (section 2), works without a server.
3. The page opens on a **Tap to start** screen (browsers only play sound after a tap; edit its
   text in `index.html`). The tap starts the song (from 00:12) and the photos together.
4. The photos `data/photo-1.jpg` to `data/photo-7.jpg` are spread evenly across the song: each
   gets an equal share of it, and the last photo plays out with the end of the song, then stays.
   Each photo has its own eye and face positions. Add or remove photos in `portrait.js` and the
   timing adjusts itself. If sound is blocked, photos change every `PORTRAIT_SLIDE_DURATION_MS`.
5. To redo a photo's eye positions, press **`C`** while it's on screen (the photos and song pause),
   then click **the eye on the left of the screen**, **the eye on the right**, and
   **the bottom of the chin**.

That's the whole portrait, live in your browser. Read on to make it permanent and fine-tune it.

## 2. Use a different photo (optional)

Browsers can't read the pixels of a local image file on their own, so a tiny script bakes
your photo into a file the page can load. It needs [Node.js](https://nodejs.org) (no packages).
An embedded `my-portrait.js` photo takes precedence over the slideshow.

To add a photo to the slideshow instead, put it in `data/` and add an entry to
`PORTRAIT_IMAGES` in `portrait.js`: either just the path, or `{ src, eyes, face }` with that
photo's own positions (press `C` on the photo to get them).

1. Copy your photo into this folder, e.g. `my-photo.jpg`.
2. In a terminal, in this folder, run:
   ```bash
   node tools/embed-photo.js my-photo.jpg
   ```
   This creates **`my-portrait.js`** (your photo + settings).
3. Open `index.html`, press **`C`** and click your eyes and chin. The page shows a block of
   `eyes: … face: …` settings (it's also copied to your clipboard).
4. Open `my-portrait.js` in any text editor and replace the `eyes` and `face` lines at the top
   with that block. Save and reload the page.

> `my-portrait.js` contains the photo itself as base64. Do not deploy or commit it if you want
> that photo to remain private.

## 3. Fine-tune it (optional)

All settings live at the top of `my-portrait.js` (or `portrait.js`). In `portrait.js`,
`PORTRAIT_SETTINGS` are the defaults and each `PORTRAIT_IMAGES` entry can override any of them
for its own photo; add `keepBackground: true` to an entry to keep that photo's white background.
Positions are fractions of the photo: `x` 0 = left edge → 1 = right edge, `y` 0 = top → 1 = bottom.
Press **`D`** to see every setting drawn as green shapes over your photo.

| Setting | What it does | Example |
|---|---|---|
| `eyes` | Eye centres and sizes, for blinking and gaze | set by pressing `C` |
| `face` | Face oval; dark areas outside it are treated as hair | set by pressing `C` |
| `wind` | Direction the hair blows: `x: 1` right, `x: -1` left, `y: -0.2` slightly up | `{ x: 1, y: -0.2 }` |
| `body` | Dark clothing areas, so they breathe instead of blowing like hair | `[[[0.05,0.88],[0.2,0.87],[0.25,1],[0.05,1]]]` |
| `hand` | Outline of a visible hand (polygon) | `[[0.23,0.55],[0.28,0.45],…]` |
| `fingers` | Each finger as a line from knuckle to fingertip | `[[[0.23,0.55],[0.26,0.49],[0.29,0.46]], …]` |

To find coordinates for `body`, `hand` and `fingers`: open your photo in any image viewer that
shows the cursor position, and divide by the photo's width/height. Or guess, press `D`, adjust.
Leave them as `[]` if you don't need them.

In `animated-ascii.js` you can also change:

| Constant | Default | Effect |
|---|---|---|
| `CHAR_SIZE` | `7.5` | Character height in px. Lower = more detail, higher = chunkier |
| `RAMP` | `" .:-~=+*?!7%8@0"` | Characters from lightest to densest |
| `REVEAL_SECONDS` | `3.4` | Longest opening reveal; slideshow photos use a shorter one so each is clear for most of its time |

## Tips for the best result

- **Background:** a plain white/light backdrop or a cut-out PNG with transparency works best.
  The background is removed automatically, and loose flyaway hairs over it are kept as faint strokes.
- **Lighting:** an evenly lit face with a clear contrast against the hair.
- **Framing:** head and shoulders, face roughly in the upper middle. Landscape or portrait both work.
- **Size:** around 700–1200 px wide is plenty; bigger photos just make `my-portrait.js` larger.

## Controls

| Do this | What happens |
|---|---|
| Move the mouse | Gentle ripples and a soft spotlight follow the cursor; the eyes follow you |
| Click / tap | A ripple spreads through the portrait |
| `C` | Set-up: click eyes and chin (pauses the slideshow until you close it) |
| `D` | Show the photo and all settings as green shapes |
| `T` | Switch between dark (colour on black) and paper (colour ink on white) |
| `S` | Save the current frame as a PNG |
| `R` | Replay the reveal |
| Drop a photo | Load a different photo instantly |

## What's alive

- **Cinematic, borderless scene**: fills the window, fades in from black, starts close on the
  eyes and pulls back; the portrait's edges feather into a drifting ASCII backdrop with a beam
  of light, vignette, film grain and a soft glow
- **Decoding reveal**: characters scramble, then settle, from the face outwards
- **Breathing**: the lower body rises, widens slightly and sways
- **Hair in the wind**: only some strands catch the wind (plus loose flyaways), pushed in the
  `wind` direction and settling back, like real hair
- **Flyaway hairs**: thin strands over the background drawn as faint `- / | \ ~` strokes
- **Blinking** and **eyes that follow** your cursor
- **Fingers**: each finger gets a bright core, a dark gap from its neighbour and a glint
- **Shimmer**, dust, cursor ripples and click ripples; respects "reduce motion"

## Share your portrait

- **Privately:** zip the folder and send it. The receiver runs `python3 -m http.server 8000` in
  it and opens http://localhost:8000. (With an embedded `my-portrait.js`, double-clicking
  `index.html` is enough.)
- **As a public web page:** deploy only if you're happy for the included photos to be publicly
  accessible. This applies to both the `data` folder and any deployed `my-portrait.js`.

## Files

| File | What it is |
|---|---|
| `index.html` | The page |
| `style.css` | Canvas and setup-message styling |
| `animated-ascii.js` | Everything else: photo → characters, animation, interaction (commented) |
| `portrait.js` | Default settings and the slideshow, with each photo's eye/face positions |
| `my-portrait.js` | Optional embedded photo + settings; keep out of public deployments if private |
| `tools/embed-photo.js` | Bakes a photo into `my-portrait.js` |

## How it works

1. The photo is drawn onto a tiny hidden canvas, one pixel per character.
2. Each pixel's brightness (with a local-contrast boost) picks a bold character from
   ` .:-~=+*?!7%8@0`: hair becomes light strokes, skin becomes solid `8 @ 0`. Each character
   takes the photo's own colour, and a blurred copy on top makes it glow.
3. The background (transparent, or white connected to the photo's edge) is removed, and the
   characters near the edge fade out over ~60px so there's no visible border.
4. Every frame, each character gets small offsets for breathing, hair, cursor and ripples; eye
   characters are swapped to move the pupils and close the lids.

## License

[MIT](LICENSE): free to use, change and share.
