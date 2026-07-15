/**
 * seedProducts.js
 * ----------------
 * One-off script to populate the database with sample products so the
 * storefront isn't empty when you demo or show it to recruiters.
 *
 * Images are placeholder graphics (via placehold.co) with the product name
 * printed on them -- not real photos. This lets every product render
 * correctly in the UI without needing a real Cloudinary upload. Swap them
 * for real photos later using the "Add Product" admin page you already built.
 *
 * USAGE:
 *   cd ecommerce_backend
 *   npm install        (if you haven't already)
 *   node seedProducts.js
 *
 * Reads MONGO_URI from config/config.env, same as the main server.
 * Safe to re-run -- it skips creating duplicate products by name.
 */

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcrypt");

dotenv.config({ path: "config/config.env" });

const { user: User } = require("./model/user");
const { product: Product } = require("./model/product");

// Simple color-coded placeholder image generator (placehold.co is a free,
// no-signup service). Each product gets a distinct background so the grid
// doesn't look monotonous.
const placeholderImage = (text, bg, fg = "ffffff") =>
  `https://placehold.co/600x600/${bg}/${fg}?text=${encodeURIComponent(text)}`;

const SIZES = ["X", "Xl", "L", "XXS", "XXL"];

const sampleProducts = [
  // ---- MEN ----
  {
    name: "Classic Cotton Shirt",
    description:
      "A breathable, everyday cotton shirt with a tailored fit. Machine washable and available in multiple sizes.",
    price: 899,
    category: "men",
    subCategory: "Shirts",
    sizes: ["L", "Xl", "XXL"],
    stock: 25,
    images: [{ public_id: "seed_men_shirt_1", url: placeholderImage("Cotton Shirt", "2c3e50") }],
  },
  {
    name: "Slim Fit Denim Jeans",
    description:
      "Durable slim-fit denim with slight stretch for comfort. Pairs well with any casual outfit.",
    price: 1499,
    category: "men",
    subCategory: "Jeans",
    sizes: ["X", "L", "Xl"],
    stock: 18,
    images: [{ public_id: "seed_men_jeans_1", url: placeholderImage("Denim Jeans", "34495e") }],
  },
  {
    name: "Bomber Jacket",
    description:
      "Lightweight bomber jacket with ribbed cuffs, perfect for layering in cooler weather.",
    price: 2199,
    category: "men",
    subCategory: "Jackets",
    sizes: ["L", "Xl", "XXL"],
    stock: 12,
    images: [{ public_id: "seed_men_jacket_1", url: placeholderImage("Bomber Jacket", "1a252f") }],
  },
  {
    name: "Graphic Print T-Shirt",
    description:
      "100% cotton crew-neck tee with a bold graphic print. Relaxed fit for all-day comfort.",
    price: 599,
    category: "men",
    subCategory: "T-Shirts",
    sizes: ["X", "L", "Xl", "XXL"],
    stock: 40,
    images: [{ public_id: "seed_men_tshirt_1", url: placeholderImage("Graphic Tee", "16a085") }],
  },

  // ---- WOMEN ----
  {
    name: "Floral Summer Dress",
    description:
      "Lightweight floral dress with a flowy silhouette, ideal for warm weather and casual outings.",
    price: 1299,
    category: "women",
    subCategory: "Dresses",
    sizes: ["XXS", "X", "L"],
    stock: 20,
    images: [{ public_id: "seed_women_dress_1", url: placeholderImage("Summer Dress", "c0392b") }],
  },
  {
    name: "High-Waist Formal Trousers",
    description:
      "Tailored high-waist trousers with a comfortable stretch fabric, great for office wear.",
    price: 1399,
    category: "women",
    subCategory: "Trousers",
    sizes: ["X", "L", "Xl"],
    stock: 22,
    images: [{ public_id: "seed_women_trousers_1", url: placeholderImage("Formal Trousers", "8e44ad") }],
  },
  {
    name: "Knit Pullover Sweater",
    description:
      "Soft knit pullover with ribbed trim, warm without being bulky. Layers well under a jacket.",
    price: 1099,
    category: "women",
    subCategory: "Sweaters",
    sizes: ["XXS", "X", "L", "Xl"],
    stock: 16,
    images: [{ public_id: "seed_women_sweater_1", url: placeholderImage("Knit Sweater", "d35400") }],
  },
  {
    name: "Denim Jacket",
    description:
      "Classic cropped denim jacket with button front, a wardrobe staple for any season.",
    price: 1799,
    category: "women",
    subCategory: "Jackets",
    sizes: ["X", "L"],
    stock: 14,
    images: [{ public_id: "seed_women_jacket_1", url: placeholderImage("Denim Jacket", "2980b9") }],
  },

  // ---- KID ----
  {
    name: "Cartoon Print T-Shirt",
    description:
      "Fun, soft cotton t-shirt with a colorful cartoon print. Durable stitching for active kids.",
    price: 399,
    category: "kid",
    subCategory: "T-Shirts",
    sizes: ["XXS", "X"],
    stock: 30,
    images: [{ public_id: "seed_kid_tshirt_1", url: placeholderImage("Kids Tee", "27ae60") }],
  },
  {
    name: "Kids Denim Dungaree",
    description:
      "Adjustable-strap denim dungaree, easy to wash and built for everyday play.",
    price: 899,
    category: "kid",
    subCategory: "Dungarees",
    sizes: ["XXS", "X", "L"],
    stock: 15,
    images: [{ public_id: "seed_kid_dungaree_1", url: placeholderImage("Kids Dungaree", "f39c12") }],
  },
  {
    name: "Fleece Hoodie",
    description:
      "Warm fleece-lined hoodie with a kangaroo pocket, perfect for chilly days at play.",
    price: 749,
    category: "kid",
    subCategory: "Hoodies",
    sizes: ["XXS", "X", "L"],
    stock: 20,
    images: [{ public_id: "seed_kid_hoodie_1", url: placeholderImage("Kids Hoodie", "e67e22") }],
  },
  {
    name: "Printed Pyjama Set",
    description:
      "Soft cotton pyjama set with a playful all-over print, comfortable for a full night's sleep.",
    price: 549,
    category: "kid",
    subCategory: "Sleepwear",
    sizes: ["XXS", "X"],
    stock: 25,
    images: [{ public_id: "seed_kid_pyjama_1", url: placeholderImage("Kids Pyjama", "9b59b6") }],
  },
];

async function getOrCreateSeedAdmin() {
  let admin = await User.findOne({ role: "admin" });
  if (admin) {
    console.log(`Using existing admin user: ${admin.email}`);
    return admin;
  }

  console.log("No admin user found -- creating a placeholder seed admin.");
  admin = await User.create({
    name: "Seed Admin",
    email: "seed-admin@example.com",
    phoneNo: 9999999999,
    password: "ChangeThisPassword123", // hashed automatically by the pre-save hook
    role: "admin",
  });
  console.log(
    "Created seed-admin@example.com / ChangeThisPassword123 -- change or delete this account later."
  );
  return admin;
}

async function run() {
  if (!process.env.MONGO_URI) {
    console.error("MONGO_URI not found in config/config.env -- aborting.");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB.");

  const admin = await getOrCreateSeedAdmin();

  let created = 0;
  let skipped = 0;

  for (const item of sampleProducts) {
    const exists = await Product.findOne({ name: item.name });
    if (exists) {
      skipped++;
      continue;
    }
    await Product.create({ ...item, user: admin._id });
    created++;
  }

  console.log(`Done. Created ${created} product(s), skipped ${skipped} already-existing product(s).`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
