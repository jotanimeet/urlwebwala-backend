import "dotenv/config";
import app from "./app.ts";
import connectDB from "./config/db.config.ts";

const port = Number(process.env.PORT) || 3000;

const startServer = async () => {
  await connectDB();

  const server = app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });

  server.on("error", (error: NodeJS.ErrnoException) => {
    if (error.code === "EADDRINUSE") {
      console.error(`Port ${port} is already in use.`);
      process.exitCode = 1;
      return;
    }

    throw error;
  });
};

startServer().catch((error) => {
  console.error("Server startup failed:", error);
  process.exitCode = 1;
});
