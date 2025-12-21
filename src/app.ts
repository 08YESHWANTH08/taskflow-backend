import express from "express";
import { globalErrorHandler } from "./middlewares/error.middleware";
import authRoutes from "./routes/auth.routes";
import taskRoutes from "./routes/task.routes";

const app = express();

// Parse JSON
app.use(express.json());

// Root route
app.get("/", (_req, res) => {
  res.status(200).json({ message: "TaskFlow Backend is running!" });
});

// Auth routes (PUBLIC)
app.use("/api/auth", authRoutes);

// Task routes (PROTECTED internally)
app.use("/api/tasks", taskRoutes);

// Health route
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "OK" });
});

// Test error route
app.get("/error-test", () => {
  throw new Error("Test error");
});

// Global error handler
app.use(globalErrorHandler);

export default app;
