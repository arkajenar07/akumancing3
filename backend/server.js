import app from "./app.js";
import config from "./src/config/app.config.js";
import prisma from "./src/utils/prismaClient.js";

async function startServer() {
  try {
    await prisma.$connect();

    app.listen(config.port, () => {
      console.log(`Server running at http://localhost:${config.port}`);
      console.log("PostgreSQL connected through Prisma.");
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

startServer();

async function shutdown() {
  console.log("Shutting down server...");
  await prisma.$disconnect();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);