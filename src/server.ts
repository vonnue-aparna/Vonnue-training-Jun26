import { httpServer } from "./app.ts";
import { prisma } from "./db/connect.ts";

const PORT = 5001;

const server = httpServer.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
});

async function shutdown(signal: NodeJS.Signals) {
  console.log("\ngracefully shutting down server...");
  server.close(async (err) => {
    if (err) {
      process.exit(1);
    }
    try {
      console.log("closeing db connections...");
      const result = await prisma.$disconnect();
      process.exit(0);
    } catch (error) {
      process.exit(1);
    }
  });
  setTimeout(() => {
    console.log("shutting down forcefully...");
    process.exit(1);
  }, 3000).unref();
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
