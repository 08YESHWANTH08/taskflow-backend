import { Request, Response } from "express";
import { User } from "../models/user.model";

export const getMe = async (req: Request, res: Response) => {
  const user = await User.findById(req.user?.id).select("-password");

  res.status(200).json({
    success: true,
    user
  });
};
