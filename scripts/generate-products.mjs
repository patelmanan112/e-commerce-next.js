import fs from "node:fs";
import path from "node:path";

const categories = [
  {
    category: "electronics",
    subcategories: ["mobile", "laptops", "audio", "cameras"],
    brands: ["ApexTech", "VoltCore", "NovaSound", "Lumina"],
    items: ["Smartphone", "Ultrabook", "Wireless Earbuds", "Mirrorless Camera", "Smartwatch", "Tablet"],
  },
  {
    category: "clothing",
    subcategories: ["shirts", "jackets", "shoes", "denim"],
    brands: ["UrbanThread", "NordicWear", "StrideCo", "CanvasLine"],
    items: ["Cotton Tee", "Windbreaker", "Running Shoes", "Slim Jeans", "Hoodie", "Chino Pants"],
  },
  {
    category: "home",
    subcategories: ["furniture", "kitchen", "lighting", "decor"],
    brands: ["HearthHome", "BrewCraft", "GlowSpace", "OakStudio"],
    items: ["Desk Lamp", "Coffee Maker", "Accent Chair", "Ceramic Vase", "Bookshelf", "Blender"],
  },
  {
    category: "sports",
    subcategories: ["fitness", "outdoor", "cycling", "yoga"],
    brands: ["PeakPulse", "TrailForge", "SpinPro", "ZenMat"],
    items: ["Dumbbell Set", "Hiking Backpack", "Road Helmet", "Yoga Mat", "Water Bottle", "Resistance Bands"],
  },
];

const colors = [
  { name: "Midnight Black", hex: "Black" },
  { name: "Silver Frost", hex: "Silver" },
  { name: "Ocean Blue", hex: "Blue" },
  { name: "Forest Green", hex: "Green" },
];

const sizes = ["Standard", "Compact", "Pro"];

const productImageBySlug = {
  smartphone: "/images/products/smartphone.webp",
  ultrabook: "/images/products/ultrabook.webp",
  "wireless-earbuds": "/images/products/wireless-earbuds.webp",
  "mirrorless-camera": "/images/products/mirrorless-camera.jpg",
  smartwatch: "/images/products/smartwatch.webp",
  tablet: "/images/products/tablet.webp",
  "cotton-tee": "/images/products/cotton-tee.webp",
  windbreaker: "/images/products/windbreaker.jpg",
  "running-shoes": "/images/products/running-shoes.webp",
  "slim-jeans": "/images/products/slim-jeans.jpg",
  hoodie: "/images/products/hoodie.jpg",
  "chino-pants": "/images/products/chino-pants.webp",
  "desk-lamp": "/images/products/desk-lamp.webp",
  "coffee-maker": "/images/products/coffee-maker.jpg",
  "accent-chair": "/images/products/accent-chair.webp",
  "ceramic-vase": "/images/products/ceramic-vase.webp",
  bookshelf: "/images/products/bookshelf.jpg",
  blender: "/images/products/blender.webp",
  "dumbbell-set": "/images/products/dumbbell-set.jpg",
  "hiking-backpack": "/images/products/hiking-backpack.webp",
  "road-helmet": "/images/products/road-helmet.jpg",
  "yoga-mat": "/images/products/yoga-mat.jpg",
  "water-bottle": "/images/products/water-bottle.webp",
  "resistance-bands": "/images/products/resistance-bands.jpg",
};

const categoryImageBySlug = {
  electronics: "/images/categories/electronics.jpg",
  clothing: "/images/categories/clothing.jpg",
  home: "/images/categories/home.jpg",
  sports: "/images/categories/sports.webp",
};

const totalProducts = 6050;
const products = [];

for (let i = 1; i <= totalProducts; i++) {
  const cat = categories[(i - 1) % categories.length];
  const subcategory = cat.subcategories[(i - 1) % cat.subcategories.length];
  const brand = cat.brands[Math.floor((i - 1) / categories.length) % cat.brands.length];
  const item = cat.items[Math.floor((i - 1) / 3) % cat.items.length];
  const basePrice = Number((19.99 + ((i * 17) % 480)).toFixed(2));
  const stock = 5 + ((i * 7) % 95);
  const rating = Number((3.5 + ((i * 3) % 15) / 10).toFixed(1));

  const variants = [0, 1, 2].map((vIdx) => {
    const color = colors[(i + vIdx) % colors.length];
    const size = sizes[vIdx % sizes.length];
    const variantPrice = Number((basePrice + vIdx * 15).toFixed(2));
    return {
      id: `${i}-v${vIdx + 1}`,
      name: `${color.hex} / ${size}`,
      color: color.name,
      size,
      price: variantPrice,
      stock: Math.max(1, Math.floor(stock / (vIdx + 1))),
      sku: `NM-${String(i).padStart(4, "0")}-V${vIdx + 1}`,
    };
  });

  const itemSlug = item.toLowerCase().replace(/\s+/g, "-");
  const productImage = productImageBySlug[itemSlug] || "/images/product-placeholder.svg";
  const categoryImage = categoryImageBySlug[cat.category] || "/images/product-placeholder.svg";

  products.push({
    id: String(i),
    name: `${brand} ${item} #${i}`,
    description: `Quality ${subcategory} ${item.toLowerCase()} from ${brand} designed for everyday performance and reliability.`,
    price: basePrice,
    brand,
    category: cat.category,
    subcategory,
    rating: Math.min(5, rating),
    images: [productImage, categoryImage],
    stock,
    variants,
  });
}

const outDir = path.resolve(import.meta.dirname, "..", "data");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "product.json");
fs.writeFileSync(outPath, JSON.stringify(products), "utf-8");
console.log(`Generated ${products.length} products at ${outPath}`);
