import { Router } from "express";
import { getMe } from "../controllers/user.controller";
import { protect } from "../middlewares/protect.middleware";

const router = Router();

router.get("/me", protect, getMe);

export default router;
