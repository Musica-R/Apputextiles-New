const BASE = "https://images.unsplash.com/photo-";

/* Unsplash photo ids (all men's shirt / menswear photos) */
const PHOTO = {
  whiteHanger: "1603252110971-b8a57087be18", // white shirt on hanger
  whiteModel: "1603252109612-24fa03d145c8", // model in white shirt
  blackModel: "1597573783009-4b9c914107da", // model in black shirt
  checkModel: "1616442690473-2ec0c452715c", // model in checked shirt
  blueModel: "1618591552964-837a5a315fb2", // model in blue shirt
  greyStripe: "1565503117139-7fd9677544e9", // grey striped collar shirt
};

/* img("whiteModel", 800, 1000) -> sized Unsplash URL */
export const img = (key, w = 800, h) =>
  `${BASE}${PHOTO[key]}?auto=format&fit=crop&q=80&w=${w}${h ? `&h=${h}` : ""}`;

/* Shown automatically if any online image fails to load.
   Plain SVG data-URI — not a file, no network needed. */
export const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='750' viewBox='0 0 600 750'>
<rect width='600' height='750' fill='#efe8df'/>
<g fill='none' stroke='#b08a63' stroke-width='6' stroke-linejoin='round'>
<path d='M210 250l-70 45 28 52 32-18v178h200V329l32 18 28-52-70-45-45 22a50 50 0 0 1-110 0z'/>
</g>
<text x='300' y='590' text-anchor='middle' font-family='Georgia,serif' font-size='26' fill='#111'>Blue Star Mens Wear</text>
<text x='300' y='625' text-anchor='middle' font-family='Arial,sans-serif' font-size='15' letter-spacing='3' fill='#6f6a64'>APPU TEXTILES</text>
</svg>`
  );

/* Ready-made sets used across the site */
export const HERO_SLIDES = [
  "/ass/banner1.webp",
   "/ass/banner2.webp",
   "/ass/banner3.webp",
];

export const CATEGORY_IMG = {
  halfSleeve: img("whiteHanger", 300, 300),
  fullSleeve: img("blueModel", 300, 300),
  formal: img("whiteModel", 300, 300),
  casual: img("checkModel", 300, 300),
  checks: img("greyStripe", 300, 300),
  plain: img("blackModel", 300, 300),
  premium: img("blueModel", 300, 300),
};

export const BANNER_IMG = {
  halfSleeve: "/ass/banner4.png",
  fullSleeve: "/ass/banner5.png",
  page: "/ass/banner4.png",
};
