import type { Request, Response } from "express";
import { createUser, loginUser } from "../services/user.service.js";

export const createNewUser = async (req: Request, res: Response) => {
  try {
    await createUser(req, res);
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ error: "Failed to create user" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    await loginUser(req, res);
  } catch (error) {
    console.error("Error logging in:", error);
    res.status(500).json({ error: "Failed to login" });
  }
};
