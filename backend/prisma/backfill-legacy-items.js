import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaClient } from "../generated/prisma/client.ts";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.LEGACY_OWNER_EMAIL;
  const password = process.env.LEGACY_OWNER_PASSWORD;

  if (!email || !password) {
    throw new Error("LEGACY_OWNER_EMAIL dan LEGACY_OWNER_PASSWORD wajib diisi.");
  }

  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("Password legacy owner harus 8-72 byte.");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const owner = await prisma.user.upsert({
    where: { email: email.toLowerCase().trim() },
    update: { passwordHash },
    create: {
      email: email.toLowerCase().trim(),
      passwordHash
    }
  });

  const result = await prisma.item.updateMany({
    where: { userId: null },
    data: { userId: owner.id }
  });

  const remaining = await prisma.item.count({
    where: { userId: null }
  });

  console.log(`Legacy owner:${owner.email}`);
  console.log(`Items assigned to legacy owner:${result.count}`);
  console.log(`Items without owner remaining:${remaining}`);

  if (remaining > 0) {
    throw new Error("Masih ada Item yang belum memiliki owner.");
  }
}

main()
  .catch((error) => {
    console.error("Backfill failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });