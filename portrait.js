// Settings for your portrait. All positions are fractions of the photo:
// x: 0 = left edge, 1 = right edge   y: 0 = top, 1 = bottom.
//
// Easiest way to fill these in: open the page, press C and click your eyes and chin.
// The page prints the numbers for you to paste here.
// Press D any time to see these shapes drawn over your photo.
//
// These are the defaults for every photo. Photos in PORTRAIT_IMAGES (below) are loaded from
// the data folder and can override any of them.
window.PORTRAIT_SETTINGS = {
  // Eye centres and sizes, used for blinking and eyes that follow the cursor.
  eyes: [
    { x: 0.40, y: 0.36, w: 0.07, h: 0.04 },
    { x: 0.56, y: 0.36, w: 0.07, h: 0.04 }
  ],
  // Rough face oval (centre and half-size). Dark areas outside it are treated as hair.
  face: { x: 0.48, y: 0.45, w: 0.16, h: 0.28 },
  // Which way the wind blows the hair: x 1 = to the right, -1 = to the left; y -0.2 = slightly up.
  wind: { x: 1, y: -0.2 },
  // Optional: dark clothing areas (polygons) so they breathe instead of blowing like hair.
  // Example: [[[0.05, 0.88], [0.20, 0.87], [0.25, 1.0], [0.05, 1.0]]]
  body: [],
  // Optional: if a hand is visible, its outline (polygon)...
  hand: [],
  // ...and each finger as a line from knuckle to fingertip, e.g. [[0.23, 0.55], [0.26, 0.49], [0.29, 0.46]]
  fingers: []
};

// The slideshow, in order. Each entry is a photo path, or { src, ...settings } where the settings
// (eyes, face, wind, body, hand, fingers) apply to that photo only and replace the ones above.
// Add keepBackground: true to keep a photo's white background and show a blurred copy behind it.
// Eye and face positions below were found with face detection; press C on a photo to redo them.
window.PORTRAIT_IMAGES = [
  {
    src: "data/photo-1.jpg",
    eyes: [{ x: 0.61, y: 0.234, w: 0.12, h: 0.028 }, { x: 0.877, y: 0.273, w: 0.12, h: 0.028 }],
    face: { x: 0.744, y: 0.32, w: 0.267, h: 0.219 }
  },
  {
    src: "data/photo-2.jpg",
    eyes: [{ x: 0.522, y: 0.207, w: 0.092, h: 0.022 }, { x: 0.727, y: 0.222, w: 0.092, h: 0.022 }],
    face: { x: 0.625, y: 0.267, w: 0.205, h: 0.174 }
  },
  {
    src: "data/photo-3.jpg",
    eyes: [{ x: 0.28, y: 0.289, w: 0.118, h: 0.028 }, { x: 0.543, y: 0.279, w: 0.118, h: 0.028 }],
    face: { x: 0.412, y: 0.344, w: 0.262, h: 0.198 }
  },
  {
    src: "data/photo-4.jpg",
    eyes: [{ x: 0.438, y: 0.229, w: 0.044, h: 0.032 }, { x: 0.535, y: 0.191, w: 0.044, h: 0.032 }],
    face: { x: 0.487, y: 0.286, w: 0.097, h: 0.252 }
  },
  {
    src: "data/photo-5.jpg",
    eyes: [{ x: 0.157, y: 0.34, w: 0.065, h: 0.016 }, { x: 0.302, y: 0.358, w: 0.065, h: 0.016 }],
    face: { x: 0.229, y: 0.392, w: 0.145, h: 0.145 }
  },
  {
    src: "data/photo-6.jpg",
    eyes: [{ x: 0.507, y: 0.207, w: 0.091, h: 0.022 }, { x: 0.71, y: 0.218, w: 0.091, h: 0.022 }],
    face: { x: 0.609, y: 0.267, w: 0.202, h: 0.182 }
  },
  {
    src: "data/photo-7.jpg",
    eyes: [{ x: 0.321, y: 0.169, w: 0.087, h: 0.022 }, { x: 0.514, y: 0.159, w: 0.087, h: 0.022 }],
    face: { x: 0.418, y: 0.224, w: 0.193, h: 0.198 }
  }
];
// Photos are spread evenly across the song; this is only used while there is no sound.
window.PORTRAIT_SLIDE_DURATION_MS = 5000;
