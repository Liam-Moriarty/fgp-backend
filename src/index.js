import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import ratelimit from "express-rate-limit";
import dotenv from "dotenv";
import HttpError from "./utils/app.error.js";

// routes imports would go here
import adminRoutes from "./routes/admin.routes.js";
import announcementRoutes from "./routes/announcement.routes.js";
import authenticationRoutes from "./routes/login.signup.routes.js";

// routes for website external access
import serviceRoutes from "./routes/services.routes.js";

import { authenticate } from "./middlewares/auth.middleware.js";

// middlewares and configurations
dotenv.config();

const app = express();

app.use(helmet()); // sets secure HTTP headers
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("FGP Systems Backend is running...");
});

// public routes
app.use("/authenticate", authenticationRoutes);

// website external access routes
app.use("/api/external", serviceRoutes);

// global auth middleware
app.use(authenticate);

// routes that requires logging in
app.use("/api/admins", adminRoutes);
app.use("/api/announcements", announcementRoutes);

// 404 handler
app.use((req, res, next) => {
  next(new HttpError("Route not found", 404));
});

// rate Limiting
const limiter = ratelimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  // standardHeaders: true,
  // legacyHeaders: false,
});
app.use(limiter);

// global error handler
app.use((err, req, res) => {
  err.message = undefined;
  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: err.message,
  });
});

export default app;
