import { Router } from "express";
import { signup, login } from "../controllers/auth.controller";
import { protect } from "../middlewares/protect.middleware";
import { getMe } from "../controllers/user.controller";
const router = Router();

// Public routes
router.post("/signup", signup);
router.post("/login", login);

// Test protected route
router.get("/me", protect, getMe);
router.get("/protected-test", protect, (_req, res) => {
  res.status(200).json({
    success: true,
    message: "You accessed a protected route!",
    user: (_req as any).user, // JWT payload
  });
});

export default router;
