import fs from "node:fs";
import path from "node:path";

const publicImagesDir = path.resolve(import.meta.dirname, "..", "public", "images");
const categoriesDir = path.join(publicImagesDir, "categories");
const productsDir = path.join(publicImagesDir, "products");

fs.mkdirSync(categoriesDir, { recursive: true });
fs.mkdirSync(productsDir, { recursive: true });

const dummyJsonDirect = {
  "products/smartphone.webp": "https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/1.webp",
  "products/ultrabook.webp": "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/1.webp",
  "products/wireless-earbuds.webp": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/1.webp",
  "products/smartwatch.webp": "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/1.webp",
  "products/tablet.webp": "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/1.webp",
  "products/cotton-tee.webp": "https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/1.webp",
  "products/running-shoes.webp": "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/1.webp",
  "products/desk-lamp.webp": "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/1.webp",
  "products/accent-chair.webp": "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp",
  "products/blender.webp": "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/1.webp",
  "products/hiking-backpack.webp": "https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/1.webp",
  "products/ceramic-vase.webp": "https://cdn.dummyjson.com/product-images/home-decoration/plant-pot/1.webp",
};

const openverseQueries = {
  "hero-banner.jpg": ["minimalist laptop desk", "modern workspace"],
  "about-showcase.jpg": ["clothing boutique store", "modern interior"],
  "categories/electronics.jpg": ["laptop smartphone", "tech gadgets"],
  "categories/clothing.jpg": ["clothing rack", "folded shirts"],
  "categories/home.jpg": ["modern living room", "home decor"],
  "categories/sports.jpg": ["gym weights", "fitness equipment"],
  "products/mirrorless-camera.jpg": ["mirrorless camera", "digital camera"],
  "products/windbreaker.jpg": ["windbreaker jacket", "rain jacket"],
  "products/slim-jeans.jpg": ["denim jeans", "blue jeans"],
  "products/hoodie.jpg": ["hoodie sweatshirt", "gray hoodie"],
  "products/chino-pants.jpg": ["khaki pants", "trousers"],
  "products/coffee-maker.jpg": ["coffee maker", "espresso machine"],
  "products/bookshelf.jpg": ["wooden bookshelf", "bookcase"],
  "products/dumbbell-set.jpg": ["dumbbell", "dumbbells"],
  "products/road-helmet.jpg": ["bicycle helmet", "cycling helmet"],
  "products/yoga-mat.jpg": ["yoga mat", "exercise mat"],
  "products/water-bottle.jpg": ["water bottle", "thermos bottle"],
  "products/resistance-bands.jpg": ["resistance band", "fitness workout"],
};

async function downloadFile(url, outPath) {
  const res = await fetch(url, {
    headers: { "User-Agent": "NextMartDemoFetcher/1.0" },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const ct = res.headers.get("content-type") || "";
  if (!ct.startsWith("image/")) throw new Error(`Non-image content-type ${ct} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 2500) throw new Error(`Too small (${buf.length} bytes) for ${url}`);
  fs.writeFileSync(outPath, buf);
  return buf.length;
}

async function fetchOpenverseImage(queries, outPath) {
  for (const query of queries) {
    try {
      const apiUrl = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&page_size=6`;
      const res = await fetch(apiUrl, {
        headers: { "User-Agent": "NextMartDemoFetcher/1.0" },
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) continue;
      const data = await res.json();
      for (const item of data.results || []) {
        for (const candidate of [item.thumbnail, item.url].filter(Boolean)) {
          try {
            const bytes = await downloadFile(candidate, outPath);
            return { url: candidate, bytes };
          } catch {
            // try next candidate
          }
        }
      }
    } catch {
      // try next query
    }
  }
  throw new Error(`No downloadable image found for queries: ${queries.join(", ")}`);
}

async function runBatched(tasks, batchSize = 6) {
  for (let i = 0; i < tasks.length; i += batchSize) {
    await Promise.all(tasks.slice(i, i + batchSize).map((fn) => fn()));
  }
}

const tasks = [
  ...Object.entries(dummyJsonDirect).map(([relPath, url]) => async () => {
    const dest = path.join(publicImagesDir, relPath);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 2500) {
      console.log(`SKIP ${relPath} (already exists)`);
      return;
    }
    const bytes = await downloadFile(url, dest);
    console.log(`OK ${relPath} (${bytes} bytes)`);
  }),
  ...Object.entries(openverseQueries).map(([relPath, queries]) => async () => {
    const dest = path.join(publicImagesDir, relPath);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 2500) {
      console.log(`SKIP ${relPath} (already exists)`);
      return;
    }
    const info = await fetchOpenverseImage(queries, dest);
    console.log(`OK ${relPath} (${info.bytes} bytes) <- ${info.url}`);
  }),
];

await runBatched(tasks, 6);
console.log("All demo images downloaded successfully.");
