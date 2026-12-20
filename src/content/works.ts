export const site = {
  name: "Julius Agbaje",
  first: "Julius",
  last: "Agbaje",
  role: "Painter",
  url: "https://juliusagbaje.vercel.app",
  instagram: "https://www.instagram.com/juliusagbaje/",
  handle: "@juliusagbaje",
  tagline: "Painter — acrylic, pencil & light",
  intro:
    "Faces crowned with knotted pipes, heads opened to the sky, empty chairs with their arms held out — paintings about what binds us, and the love that sets us free.",
};

export type Category = "portraits" | "objects" | "works-on-paper";

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "portraits", label: "Portraits" },
  { id: "objects", label: "Chairs & objects" },
  { id: "works-on-paper", label: "Drawing & installation" },
];

export type Img = { src: string; w: number; h: number; alt: string; pos?: string };

export type Work = {
  slug: string;
  title: string;
  year?: number;
  medium: string;
  category: Category;
  image: Img;
  details?: Img[];
};

const img = (src: string, w: number, h: number, alt: string, pos?: string): Img => ({ src: `/works/${src}.webp`, w, h, alt, pos });

export const works: Work[] = [
  {
    slug: "yankee-dreams-i",
    title: "Yankee Dreams I",
    year: 2022,
    medium: "Acrylic on canvas",
    category: "portraits",
    image: img("yankee-dreams-i", 1175, 1792, "A man in a coral puffer jacket, his eyes hidden under a crown of knotted dark pipes, stands before an arched window full of pink clouds."),
  },
  {
    slug: "all-till-gods-ii",
    title: "We’re All Shit Till We’re God’s II",
    year: 2022,
    medium: "Acrylic on canvas",
    category: "portraits",
    image: img("all-till-gods-ii", 1279, 1720, "A smiling bearded man rises from a tiled toilet block crowned with tangled grey pipes, a white dove beside him and a crow overhead, against a pink wall."),
    details: [
      img("all-till-gods-ii-d1", 1120, 1400, "Detail: the dove leaning in towards the smiling face beneath the knotted pipes."),
      img("all-till-gods-ii-d2", 1120, 1400, "Detail: a urinal, a roadworks sign and boarded-up planks beside a bending blue pipe."),
      img("all-till-gods-ii-d3", 1120, 1400, "Detail: a crow in flight above a black pipe and a men’s room sign."),
    ],
  },
  {
    slug: "pipes-blue",
    title: "Untitled (The Pipes That Bind Us)",
    year: 2022,
    medium: "Acrylic on canvas",
    category: "portraits",
    image: img("pipes-blue", 1440, 1560, "A woman in a navy polka-ring top, her head opened into twisting blue pipes, before a mint-green halo while a crow flies past.", "50% 40%"),
  },
  {
    slug: "head-in-the-clouds",
    title: "Head in the Clouds",
    year: 2022,
    medium: "Acrylic on canvas",
    category: "portraits",
    image: img("head-in-the-clouds", 1192, 1788, "A shirtless man sits on a folding chair; the top of his head is open to a deep blue sky full of white clouds inside a red circle."),
    details: [
      img("head-in-the-clouds-d1", 1122, 1400, "Detail: the open head dissolving into cloud and cobalt sky."),
      img("head-in-the-clouds-d2", 1122, 1400, "Detail: clasped hands resting on blue shorts."),
    ],
  },
  {
    slug: "chair-always-open",
    title: "A Chair’s Arms Are Always Open",
    year: 2023,
    medium: "Acrylic on canvas",
    category: "objects",
    image: img("chair-always-open", 1440, 1800, "A lone metal chair with a pale yellow seat floats in a blue room, a glowing red window behind it."),
  },
  {
    slug: "chair-never-closed-ii",
    title: "A Chair’s Arms Are Never Closed II",
    medium: "Acrylic on canvas",
    category: "objects",
    image: img("chair-never-closed-ii", 1440, 1716, "A worn red leather armchair sits under an amber traffic light on a pale blue ground traced with pipe-like lines."),
  },
  {
    slug: "love-weights",
    title: "Love Weights",
    medium: "Painting on canvas",
    category: "objects",
    image: img("love-weights", 1440, 1722, "Three red heart-shaped balloons tied with red string to a pair of dumbbells on a grey floor, against a teal wall."),
    details: [img("love-weights-d1", 1172, 1400, "Detail: the foil sheen on the heart balloons.")],
  },
  {
    slug: "still-life",
    title: "Untitled (Clock, Weight, Lantern)",
    medium: "Painting",
    category: "objects",
    image: img("still-life", 1791, 1800, "A red alarm clock and a red dumbbell lie in front of a glowing lantern with a gravestone inside, crows perched around them, clouds behind."),
  },
  {
    slug: "do-you-thirst",
    title: "Do You Thirst?",
    year: 2026,
    medium: "Pencil on paper",
    category: "works-on-paper",
    image: img("do-you-thirst", 1393, 1800, "A pencil drawing of a young man in a striped shirt, framed in a dark column topped by an upturned plastic basin."),
  },
  {
    slug: "for-god-so-loved",
    title: "Untitled (John 3:16)",
    medium: "Luminous paint, wall & chair — installation",
    category: "works-on-paper",
    image: img("for-god-so-loved", 1440, 1722, "In a dark room, glowing green words — For God so loved the world, that He gave His only begotten Son — hang on the wall above a single wooden chair."),
  },
];

export const bySlug = (slug: string) => works.find((w) => w.slug === slug)!;

export const heroSlugs = ["yankee-dreams-i", "head-in-the-clouds", "chair-always-open", "all-till-gods-ii", "love-weights"];

export const rooms = [
  {
    numeral: "I",
    name: "The Pipes That Bind Us",
    slug: "yankee-dreams-i",
    extra: ["all-till-gods-ii", "pipes-blue"],
    text: [
      "The faces are never whole. Where the eyes should be, the head opens and pipes climb out — knotted, looped, tied back on themselves. They read as crowns, and as tangled thoughts, and as the plumbing of a life that has been routed somewhere it shouldn’t go.",
      "Around them, Julius places small witnesses: a dove leaning in close, a crow lifting off, a roadworks sign, a boarded-up wall. Flat, sweet colour — coral, mint, cobalt — holds it all in a kind of calm.",
    ],
  },
  {
    numeral: "II",
    name: "Head in the Clouds",
    slug: "head-in-the-clouds",
    extra: [],
    text: [
      "Painted at the turn of 2022, when, as he put it, everyone does a little “introspection or retrospection at the beginning and end of a calendar year.”",
      "A man rests on a folding chair, hands clasped. The top of his head is simply gone — replaced by the sky behind him, so it is hard to say whether he is looking out at heaven or heaven is looking in.",
    ],
  },
  {
    numeral: "III",
    name: "A Chair’s Arms",
    slug: "chair-always-open",
    extra: ["chair-never-closed-ii"],
    text: [
      "An ongoing series of empty chairs, each one waiting. A school chair in a blue room with one red window lit; a leather armchair under an amber traffic light — the moment between stop and go.",
      "“He bids you come, all who come to Him will be helped. He will not cast away those who truly come.”",
    ],
  },
  {
    numeral: "IV",
    name: "Love Weights",
    slug: "love-weights",
    extra: [],
    text: [
      "Heart balloons that should float away are tied down to dumbbells. Julius wrote that the love of God “is grounded, it is not fickle, it’s not just emotional, it is sturdy and trustworthy. It is like balloons tied to weights, but so much better.”",
    ],
  },
];

export const details: { img: Img; from: string }[] = [
  { img: bySlug("all-till-gods-ii").details![0], from: "We’re All Shit Till We’re God’s II" },
  { img: bySlug("head-in-the-clouds").details![0], from: "Head in the Clouds" },
  { img: bySlug("love-weights").details![0], from: "Love Weights" },
  { img: bySlug("all-till-gods-ii").details![2], from: "We’re All Shit Till We’re God’s II" },
  { img: { ...bySlug("still-life").image, alt: "Detail: a crow perched on top of the glowing lantern.", pos: "62% 8%" }, from: "Untitled (Clock, Weight, Lantern)" },
  { img: bySlug("head-in-the-clouds").details![1], from: "Head in the Clouds" },
  { img: { ...bySlug("do-you-thirst").image, alt: "Detail: the drawn face, looking back over his shoulder.", pos: "60% 72%" }, from: "Do You Thirst?" },
  { img: bySlug("all-till-gods-ii").details![1], from: "We’re All Shit Till We’re God’s II" },
];

export const process = [
  {
    n: "i",
    title: "Drawing it out",
    text: "Everything starts in the sketchbook: the clock, the dumbbell and the lantern blocked in with a pencil, then shaded and lifted out with an eraser until the light sits right.",
    video: { src: "/works/sketch.mp4", poster: "/works/sketch-poster.webp" },
  },
  {
    n: "ii",
    title: "Grisaille",
    text: "The composition goes onto the surface in greys only. Working in tone first settles the volumes and shadows before a single colour is chosen.",
    img: img("still-life-stage-1", 1392, 1400, "Grey underpainting of the clock, dumbbell and lantern against a rough wall."),
  },
  {
    n: "iii",
    title: "Building the sky",
    text: "Clouds arrive and the room opens up. A corrugated wall, a grille and the crank of the lantern are added — still in grey.",
    img: img("still-life-stage-2", 1392, 1400, "The grey underpainting now with clouds drifting behind the objects."),
  },
  {
    n: "iv",
    title: "Colour",
    text: "Finally the glazes: hot red on the clock and the weight, acid light in the lantern, crows gathering. The grey is still underneath, holding everything together.",
    img: img("still-life", 1791, 1800, "The finished painting in full colour, with crows and a gravestone inside the lantern."),
  },
];

export const studio = img("studio-easels", 1440, 936, "Two canvases on table easels in the studio, a palette of mixed acrylics in front of them.");
export const reference = img("do-you-thirst-reference", 508, 657, "Reference photo: a plastic basin resting on a green drum against a yellow wall.");
export const street = img("street-market", 1393, 1800, "A young man looks back at the camera in a busy market while sacks are loaded onto a truck behind him.");

export const poem = {
  title: "Do you thirst, son?",
  lines: [
    "Do you thirst, son?",
    "does your heart faint?",
    "Do you long for the water from your father’s well?",
    "",
    "Come back home, o prodigal.",
    "Your father’s arms are open still",
  ],
};

export const timeline = {
  shows: [{ year: 2022, text: "Group exhibition with The Artists Commune" }],
  collaborations: [{ year: 2022, text: "Two-canvas collaboration with painter Olubankole Olabode" }],
};

export type LightItem = { src: string; w: number; h: number; alt: string; title: string; sub?: string };

export const toItem = (w: Work): LightItem => ({
  ...w.image,
  title: w.title,
  sub: [w.medium, w.year ?? "n.d."].join(" · "),
});
