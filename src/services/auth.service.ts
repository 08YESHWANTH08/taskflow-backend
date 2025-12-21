import { User } from "../models/user.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../utils/AppError";

export const signup = async (email: string, password: string) => {
  try {
    // 1️⃣ Validate input
    if (!email || !password) {
      throw new AppError("Email and password are required", 400);
    }

    // 2️⃣ Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) throw new AppError("User already exists", 400);

    // 3️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4️⃣ Create user
    const user = await User.create({ email, password: hashedPassword });

    // 5️⃣ Return user info
    return { id: user._id, email: user.email };
  } catch (error) {
    console.error("Signup error:", error); // log error for debugging
    throw error;
  }
};

export const login = async (email: string, password: string) => {
  try {
    // 1️⃣ Validate input
    if (!email || !password) {
      throw new AppError("Email and password are required", 400);
    }

    // 2️⃣ Find user
    const user = await User.findOne({ email });
    if (!user) throw new AppError("Invalid credentials", 401);

    // 3️⃣ Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new AppError("Invalid credentials", 401);

    // 4️⃣ Generate JWT
    const token = jwt.sign({ id: user._id }, env.jwtSecret, { expiresIn: "1d" });

    return { token };
  } catch (error) {
    console.error("Login error:", error); // log error for debugging
    throw error;
  }
};
