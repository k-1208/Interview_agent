import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import campaignRoutes from "./routes/campaign.routes.js";
import resumeRoutes from "./routes/resume.routes.js";
import interviewRoutes from './routes/interview.routes.js';
import candidatesRoutes from './routes/candidates.routes.js';
import userRoutes from './routes/user.routes.js';

dotenv.config();

const app = express();
app.use(cors({ origin: "*" }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Routes
app.use("/api/resume", resumeRoutes);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/interviews', interviewRoutes);
app.use('/api/candidates', candidatesRoutes);
app.use('/api/users', userRoutes);

export default app;
