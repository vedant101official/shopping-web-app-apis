import { Request, Response } from "express";
import { loginUser } from "../services/auth.service.js";
import { generateToken } from "../utils/jwt.js";

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await loginUser(email, password);

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = generateToken({ id: user.id });
  res.json({ token });
};