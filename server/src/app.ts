import express, { Application } from "express";
import cors from "cors";
import morgan from "morgan";

import routes from "./routes";
import { corsOptions } from "./config";
import { errorHandler } from "./middlewares";

const app: Application = express();

/* -------------------- GLOBAL MIDDLEWARES -------------------- */

// Enable CORS
app.use(cors(corsOptions));

// Request logger (dev-friendly)
app.use(morgan("dev"));

// Parse JSON & URL encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* -------------------- HEALTH CHECK -------------------- */

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy 🚀",
  });
});

/* -------------------- API ROUTES -------------------- */

app.use("/api", routes);
// app.use("/api/auth/register", (req, res) => {
//   console.log(req.body);
//   res.json({ message: "Register endpoint" });
// });

/* -------------------- GLOBAL ERROR HANDLER -------------------- */

app.use(errorHandler);

export default app;
