import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaClient } from "../generated/prisma/client.ts";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.SEED_USER_EMAIL;
  const password = process.env.SEED_USER_PASSWORD;

  if (!email || !password) {
    throw new Error("SEED_USER_EMAIL dan SEED_USER_PASSWORD wajib diisi.");
  }

  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("Password seed harus 8-72 byte.");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const demoUser = await prisma.user.upsert({
    where: { email: email.toLowerCase().trim() },
    update: { passwordHash },
    create: {
      email: email.toLowerCase().trim(),
      passwordHash
    }
  });

  // Reset data demo. Jangan jalankan pada database berisi data penting.
  await prisma.item.deleteMany();
  await prisma.category.deleteMany();

  const categories = await Promise.all([
    prisma.category.create({
      data: { name: "Electronics", description: "Electronic products" }
    }),
    prisma.category.create({
      data: { name: "Fashion", description: "Fashion and clothing" }
    }),
    prisma.category.create({
      data: { name: "Books", description: "Books and learning materials" }
    }),
    prisma.category.create({
      data: { name: "Sports", description: "Sports equipment" }
    }),
    prisma.category.create({
      data: { name: "Accessories", description: "Daily accessories" }
    })
  ]);

  const items = [
    { name: "Wireless Mouse", description: "Bluetooth mouse", price: "150000", stock: 20, categoryId: categories[0].id },
    { name: "Mechanical Keyboard", description: "RGB keyboard", price: "450000", stock: 10, categoryId: categories[0].id },
    { name: "USB Hub", description: "USB-C hub", price: "125000", stock: 15, categoryId: categories[0].id },
    { name: "Headphones", description: "Over-ear headphones", price: "350000", stock: 8, categoryId: categories[0].id },

    { name: "Basic T-Shirt", description: "Cotton shirt", price: "75000", stock: 30, categoryId: categories[1].id },
    { name: "Hoodie", description: "Casual hoodie", price: "180000", stock: 12, categoryId: categories[1].id },
    { name: "Jeans", description: "Denim pants", price: "220000", stock: 14, categoryId: categories[1].id },
    { name: "Jacket", description: "Light jacket", price: "300000", stock: 6, categoryId: categories[1].id },

    { name: "Clean Code", description: "Software engineering book", price: "120000", stock: 9, categoryId: categories[2].id },
    { name: "JavaScript Guide", description: "JavaScript learning book", price: "95000", stock: 11, categoryId: categories[2].id },
    { name: "Database Design", description: "Database fundamentals", price: "110000", stock: 7, categoryId: categories[2].id },
    { name: "Algorithm Basics", description: "Algorithms introduction", price: "100000", stock: 13, categoryId: categories[2].id },

    { name: "Football", description: "Standard football", price: "175000", stock: 10, categoryId: categories[3].id },
    { name: "Basketball", description: "Indoor basketball", price: "200000", stock: 8, categoryId: categories[3].id },
    { name: "Yoga Mat", description: "Exercise mat", price: "130000", stock: 16, categoryId: categories[3].id },
    { name: "Skipping Rope", description: "Fitness rope", price: "50000", stock: 25, categoryId: categories[3].id },

    { name: "Backpack", description: "Daily backpack", price: "250000", stock: 9, categoryId: categories[4].id },
    { name: "Wallet", description: "Compact wallet", price: "85000", stock: 18, categoryId: categories[4].id },
    { name: "Wrist Watch", description: "Casual watch", price: "400000", stock: 5, categoryId: categories[4].id },
    { name: "Water Bottle", description: "Reusable bottle", price: "65000", stock: 22, categoryId: categories[4].id }
  ];

  await prisma.item.createMany({
    data: items.map((item) => ({
      ...item,
      userId: demoUser.id,
      imagePath: null
    }))
  });

  console.log("Seeder completed: 1 demo user, 5 categories, 20 items.");
  console.log(`Demo email:${demoUser.email}`);
  console.log("Use SEED_USER_PASSWORD from .env to log in.");
}

main()
  .catch((error) => {
    console.error("Seeder failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });