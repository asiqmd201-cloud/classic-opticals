// Run with: npm run seed:admin
// Creates the initial admin account (from .env) and a starter set of
// categories so the dashboard isn't empty on first login.
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Admin from "../models/Admin.js";
import Category from "../models/Category.js";

dotenv.config();

const run = async () => {
  await connectDB();

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD in your .env file first.");
    process.exit(1);
  }

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`Admin ${email} already exists. Skipping.`);
  } else {
    await Admin.create({ name: "Store Owner", email, password, role: "superadmin" });
    console.log(`Admin account created: ${email}`);
  }

  const defaultCategories = [
    { name: "Eyeglasses", description: "Prescription and blue-light eyeglasses" },
    { name: "Sunglasses", description: "UV-protective sunglasses" },
    { name: "Reading Glasses", description: "Ready-to-wear reading glasses" },
    { name: "Kids Glasses", description: "Durable frames sized for children" },
  ];

  for (const cat of defaultCategories) {
    const slug = cat.name.toLowerCase().replace(/\s+/g, "-");
    const exists = await Category.findOne({ slug });
    if (!exists) await Category.create({ ...cat, slug });
  }

  console.log("Seed complete.");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
