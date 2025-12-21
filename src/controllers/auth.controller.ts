import { Request, Response, NextFunction } from "express";
import * as AuthService from "../services/auth.service";

export const signup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const user = await AuthService.signup(email, password);
    res.status(201).json({ success: true, user });
  } catch (err) {
    next(err); // THIS IS CRUCIAL
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const data = await AuthService.login(email, password);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err); // pass error to global handler
  }
};
