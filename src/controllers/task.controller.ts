import { Request, Response, NextFunction } from "express";
import { Task } from "../models/task.model";
import { AppError } from "../utils/AppError";

/**
 * Create a new task (Protected)
 */
export const createTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return next(new AppError("Title is required", 400));
    }

    const task = await Task.create({
      title,
      description,
      user: req.user!.id,
    });

    res.status(201).json({
      success: true,
      task,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get logged-in user's tasks (Protected)
 */
export const getMyTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tasks = await Task.find({ user: req.user!.id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      tasks,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Update a task by ID (Protected)
 */
export const updateTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user!.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!task) {
      return next(new AppError("Task not found or not authorized", 404));
    }

    res.status(200).json({
      success: true,
      task,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Delete a task by ID (Protected)
 */
export const deleteTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user!.id });

    if (!task) {
      return next(new AppError("Task not found or not authorized", 404));
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};
