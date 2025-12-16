import app from "./app";
import { env, connectDB } from "./config";
import dotenv from "dotenv";
import { logger } from "./utils";

dotenv.config();

const startServer = async () => {
  try {
    const PORT = env.PORT || 5000;
    await connectDB();

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });

    process.on("uncaughtException", (err) => {
      logger.error("Uncaught Exception:", err);
      process.exit(1);
    });

    process.on("unhandledRejection", (err) => {
      logger.error("Unhandled Rejection:", err);
      process.exit(1);
    });

    process.on("SIGTERM", () => {
      logger.info("SIGTERM received, shutting down gracefully");
      process.exit(0);
    });

    process.on("SIGINT", () => {
      logger.info("SIGINT received, shutting down gracefully");
      process.exit(0);
    });

    process.on("exit", () => {
      logger.info("Process exited");
    });

    process.on("SIGHUP", () => {
      logger.info("SIGHUP received, shutting down gracefully");
      process.exit(0);
    });

    process.on("SIGKILL", () => {
      logger.info("SIGKILL received, shutting down gracefully");
      process.exit(0);
    });
  } catch (error) {
    logger.error("Failed to start server", error);
    process.exit(1);
  }
};

startServer();
