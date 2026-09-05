import { app } from "./app.ts";

const PORT = 3000;

async function startServer() {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
