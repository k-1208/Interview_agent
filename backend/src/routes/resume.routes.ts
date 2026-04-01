import { Router } from "express";
import {
  upload,
  uploadResume,
} from "../controller/resume.controller.js";

const router = Router();

router.post("/upload", upload.single("resume"), uploadResume);

export default router;
