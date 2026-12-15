// The three scenes, their time limits, and where each difference hides.
// Coordinates are in each panel's own 600 by 450 picture space.
export const PANEL_WIDTH = 600;
export const PANEL_HEIGHT = 450;

export const LEVELS = [
  {
    id: "harbor-dawn",
    name: "Harbor Dawn",
    difficulty: "Easy",
    seconds: 180,
    intro: "Dawn at the little harbor. Seven things changed between the twins.",
    differences: [
      { id: "flag", x: 318, y: 112, r: 30, label: "the boat flag changed colour" },
      { id: "gull", x: 438, y: 68, r: 30, label: "a seagull vanished" },
      { id: "lighthouse-window", x: 80, y: 158, r: 27, label: "the lighthouse window went dark" },
      { id: "sail-stripe", x: 302, y: 214, r: 38, label: "the sail lost its stripe" },
      { id: "pier-lantern", x: 122, y: 318, r: 30, label: "the pier lantern went out" },
      { id: "fish", x: 474, y: 368, r: 32, label: "the jumping fish is gone" },
      { id: "smoke", x: 208, y: 128, r: 34, label: "the chimney smoke stopped" },
    ],
  },
  {
    id: "night-market",
    name: "Night Market",
    difficulty: "Medium",
    seconds: 210,
    intro: "Lanterns, stalls and one suspicious cat. Nine differences tonight.",
    differences: [
      { id: "moon-star", x: 522, y: 62, r: 28, label: "the star beside the moon vanished" },
      { id: "roof-cat", x: 148, y: 116, r: 32, label: "the roof cat slipped away" },
      { id: "awning", x: 148, y: 208, r: 40, label: "the awning stripes changed colour" },
      { id: "big-lantern", x: 300, y: 152, r: 34, label: "the great lantern changed colour" },
      { id: "sign", x: 458, y: 192, r: 32, label: "the shop sign swapped its symbol" },
      { id: "apples", x: 118, y: 368, r: 36, label: "the apples turned green" },
      { id: "vendor-hat", x: 382, y: 296, r: 30, label: "the vendor lost a hat" },
      { id: "string-bulb", x: 238, y: 96, r: 27, label: "one string bulb is missing" },
      { id: "window-plant", x: 522, y: 288, r: 30, label: "the window plant disappeared" },
    ],
  },
  {
    id: "observatory-garden",
    name: "Observatory Garden",
    difficulty: "Hard",
    seconds: 240,
    intro: "Twilight among the telescopes. Eleven quiet little changes.",
    differences: [
      { id: "planet-ring", x: 508, y: 72, r: 34, label: "the planet lost its ring" },
      { id: "telescope-band", x: 176, y: 146, r: 34, label: "the telescope band changed colour" },
      { id: "owl", x: 434, y: 138, r: 32, label: "the owl closed its eyes" },
      { id: "butterfly", x: 322, y: 212, r: 30, label: "the butterfly changed colour" },
      { id: "fountain-orb", x: 300, y: 298, r: 32, label: "the fountain orb changed colour" },
      { id: "mushroom", x: 96, y: 388, r: 32, label: "the mushroom lost its spots" },
      { id: "flowers", x: 502, y: 392, r: 36, label: "the flower bed changed colour" },
      { id: "bench-book", x: 414, y: 356, r: 30, label: "the book left the bench" },
      { id: "path-stone", x: 248, y: 414, r: 30, label: "a stepping stone is missing" },
      { id: "garden-lantern", x: 548, y: 302, r: 30, label: "the garden lantern went out" },
      { id: "dome-clock", x: 168, y: 238, r: 30, label: "the dome clock tells another time" },
    ],
  },
];
