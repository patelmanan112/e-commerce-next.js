import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";

const app = express();
const PORT = process.env.PORT || 4000;
const DATA_PATH = path.resolve(import.meta.dirname, "..", "data", "product.json");

app.use(cors());
app.use(express.json());

function loadProducts() {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/products", (req, res) => {
  try {
    let products = loadProducts();
    const {
      category,
      subcategory,
      search,
      sort,
      page = "1",
      limit = "12",
    } = req.query;

    if (category && typeof category === "string") {
      const cat = category.toLowerCase();
      products = products.filter((p) => p.category.toLowerCase() === cat);
    }

    if (subcategory && typeof subcategory === "string") {
      const sub = subcategory.toLowerCase();
      products = products.filter((p) => p.subcategory.toLowerCase() === sub);
    }

    if (search && typeof search === "string") {
      const q = search.toLowerCase().trim();
      if (q) {
        products = products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q)
        );
      }
    }

    if (sort === "price-asc") {
      products = [...products].sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      products = [...products].sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      products = [...products].sort((a, b) => b.rating - a.rating);
    } else if (sort === "name") {
      products = [...products].sort((a, b) => a.name.localeCompare(b.name));
    }

    const pageNum = Math.max(1, Number.parseInt(String(page), 10) || 1);
    const limitNum = Math.min(100, Math.max(1, Number.parseInt(String(limit), 10) || 12));
    const total = products.length;
    const totalPages = Math.max(1, Math.ceil(total / limitNum));
    const start = (pageNum - 1) * limitNum;
    const paginated = products.slice(start, start + limitNum);

    res.json({
      products: paginated,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages,
      },
    });
  } catch (err) {
    console.error("Error listing products:", err);
    res.status(500).json({ error: "Failed to load products" });
  }
});

app.get("/products/:id", (req, res) => {
  try {
    const { id } = req.params;
    if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) {
      return res.status(400).json({ error: "Invalid product ID format" });
    }

    const products = loadProducts();
    const product = products.find((p) => String(p.id) === String(id));
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    return res.json(product);
  } catch (err) {
    console.error("Error loading product:", err);
    return res.status(500).json({ error: "Failed to load product" });
  }
});

app.listen(PORT, () => {
  console.log(`Express API server running on http://localhost:${PORT}`);
});
