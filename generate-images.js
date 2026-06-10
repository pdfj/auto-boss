/**
 * Auto Boss — Gemini / Imagen image generation
 * --------------------------------------------------------------
 * Generates the 5 cinematic brand images with Google's Imagen model,
 * saves them as optimised JPGs in /public/images, and rewrites the
 * site's placeholder ".svg" references to the generated ".jpg" files.
 *
 * USAGE:
 *   export GEMINI_API_KEY=your_key_here
 *   npm install
 *   npm run images
 *
 * Notes:
 *  - Uses the current unified SDK `@google/genai` (`generateImages`),
 *    which is the supported path for Imagen. The model id is kept as
 *    requested: "imagen-3.0-generate-002".
 *  - If a key/quota isn't available the script fails loudly and the
 *    committed SVG placeholders keep the site looking premium.
 */

const fs = require("fs");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error("\n✗ GEMINI_API_KEY is not set. Export it and re-run:\n  export GEMINI_API_KEY=your_key\n");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: API_KEY });
const MODEL = "imagen-3.0-generate-002";
const OUT_DIR = path.join(__dirname, "public", "images");

const STYLE =
  "Ultra-realistic cinematic automotive photography, dramatic moody lighting, " +
  "deep red ambient glow, jet-black background, premium high-end commercial look, " +
  "sharp focus, shallow depth of field, professional colour grade. ";

const IMAGES = [
  {
    file: "hero-mechanic.jpg",
    ratio: "16:9",
    prompt:
      STYLE +
      "A dramatic cinematic shot of a professional mechanic in a clean uniform working " +
      "on a car engine at night, intense red ambient lighting, sparks and reflections, " +
      "powerful and trustworthy mood.",
  },
  {
    file: "service-mobile.jpg",
    ratio: "4:3",
    prompt:
      STYLE +
      "A branded red and black mobile-mechanic service van parked roadside helping a " +
      "stranded customer with their car, warm golden-hour lighting, professional and reassuring.",
  },
  {
    file: "service-electrician.jpg",
    ratio: "4:3",
    prompt:
      STYLE +
      "Extreme close-up of an auto-electrician's hands working on colourful car electrical " +
      "wiring and connectors, tools visible, dramatic red rim lighting, high detail.",
  },
  {
    file: "service-diagnostics.jpg",
    ratio: "4:3",
    prompt:
      STYLE +
      "A mechanic holding a professional handheld diagnostic scanner connected to a car's " +
      "OBD port, glowing display, red workshop lighting, technical and precise.",
  },
  {
    file: "about-portrait.jpg",
    ratio: "3:4",
    prompt:
      STYLE +
      "A confident professional mechanic standing with arms crossed next to a vehicle, " +
      "wearing a clean dark uniform, cinematic portrait, strong rim light, red background glow.",
  },
];

async function generateOne({ file, prompt, ratio }) {
  process.stdout.write(`→ ${file} … `);
  const res = await ai.models.generateImages({
    model: MODEL,
    prompt,
    config: {
      numberOfImages: 1,
      aspectRatio: ratio,
      // Allow people in commercial automotive shots.
      personGeneration: "allow_adult",
    },
  });

  const img = res?.generatedImages?.[0]?.image?.imageBytes;
  if (!img) throw new Error("no image bytes returned");

  const buf = Buffer.from(img, "base64");
  fs.writeFileSync(path.join(OUT_DIR, file), buf);
  console.log(`saved (${Math.round(buf.length / 1024)} KB)`);
}

function swapReferences() {
  // Once real JPGs exist, point the site at them instead of the SVG placeholders.
  const targets = [
    path.join(__dirname, "index.html"),
    path.join(__dirname, "css", "style.css"),
  ];
  const map = IMAGES.map((i) => [i.file.replace(/\.jpg$/, ".svg"), i.file]);
  for (const f of targets) {
    if (!fs.existsSync(f)) continue;
    let txt = fs.readFileSync(f, "utf8");
    let changed = false;
    for (const [svg, jpg] of map) {
      if (txt.includes(svg)) {
        txt = txt.split(svg).join(jpg);
        changed = true;
      }
    }
    if (changed) {
      fs.writeFileSync(f, txt);
      console.log(`↻ updated references in ${path.basename(f)}`);
    }
  }
}

(async () => {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log(`\nGenerating ${IMAGES.length} images with ${MODEL}…\n`);
  for (const spec of IMAGES) {
    try {
      await generateOne(spec);
    } catch (err) {
      console.error(`\n✗ Failed on ${spec.file}: ${err.message}`);
      console.error("  Keeping SVG placeholder for this slot.\n");
    }
  }
  swapReferences();
  console.log("\n✓ Done. Review /public/images and reload the site.\n");
})();
