import { Router } from "express";
import { createTask, getMyTasks, updateTask, deleteTask } from "../controllers/task.controller";
import { protect } from "../middlewares/protect.middleware";

const router = Router();

// Apply JWT protection to all task routes
router.use(protect);

// Create a task
router.post("/", createTask);

// Get logged-in user's tasks
router.get("/", getMyTasks);

// Update a task by ID
router.patch("/:id", updateTask);

// Delete a task by ID
router.delete("/:id", deleteTask);

export default router;
