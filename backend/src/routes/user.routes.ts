import { Router } from "express";
import { createNewUser, login } from "../controller/user.controller.js";

const router = Router();

// POST /api/users/create - Create a new user
router.post("/create", createNewUser);

// POST /api/users/login - Login
router.post("/login", login);
export default router;
