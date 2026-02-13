import express from "express";
import routes from "./routes/index.js";
import { connectDB, disConnectDB } from "./config/db.js";
import { config } from "dotenv";

config();
connectDB();

const app = express();

// Body parsing middle
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", routes);

app.listen(process.env.PORT, () => {
  console.log("\nServer and Databases Connection");
  console.log("+--------+-------------------------------+");
  console.log(`|SERVER  | Status : Running | Port: ${process.env.PORT} |`);
  console.log("+--------+-------------------------------+");
});

process.on("unhandledRejection", (err) => {
  console.error("unhandled Rejection:", err);
  server.close(async () => {
    await disConnectDB();
    process.exit(1);
  });
});

process.on("uncaughtException", async (err) => {
  console.error("uncaught Exception", err);
  await disConnectDB();
  process.exit(1);
});

process.on("SIGTERM", async (err) => {
  console.log("SIGTERM received shutting down gracefully");
  server.close(async () => {
    process.exit(0);
  });
});
