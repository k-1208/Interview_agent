import type { Request, Response } from "express";
import multer from "multer";
import path from "path";
import { parsePDFBuffer } from "../utils/pdfParse.js";
import { parseResume } from "../services/llmParser.service.js";

const fileFilter = (
    req: Request,
    file: Express.Multer.File,
    cb: multer.FileFilterCallback,
    ) => {
    const allowedMimes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    const allowedExtensions = [".pdf", ".doc", ".docx"];
    const ext = path.extname(file.originalname).toLowerCase();

    if (allowedMimes.includes(file.mimetype) || allowedExtensions.includes(ext)) {
        cb(null, true);
    } else {
        cb(
        new Error("Invalid file type. Only PDF and DOC/DOCX files are allowed."),
        );
    }
};

export const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
});


export const uploadResume = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    if (req.file.mimetype !== "application/pdf") {
      return res.status(400).json({
        success: false,
        message: "Only PDF files are supported for parsing at this time",
      });
    }

    console.log(`Parsing PDF: ${req.file.originalname}`);

    const extractedText = await parsePDFBuffer(req.file.buffer);
    console.log(`Extracted ${extractedText.length} characters from PDF`);

    console.log("Sending text to LLM for structured parsing...");
    const parsedResume = await parseResume(extractedText);
    console.log("Resume parsed successfully by LLM");

    // If candidateId is provided, update candidate data
    const { candidateId } = req.body;
    if (candidateId) {
      try {
        const { prisma } = await import("../utils/primsaClient.js");
        
        const candidate = await prisma.candidate.findUnique({
          where: { id: candidateId },
        });

        if (candidate) {
          // Update candidate basic info
          await prisma.candidate.update({
            where: { id: candidateId },
            data: {
              name: parsedResume.name || candidate.name,
              email: parsedResume.email || candidate.email,
              phone: parsedResume.phone || candidate.phone,
              resumeUploaded: true,
            },
          });
          console.log(`Updated candidate ${candidateId} with resume data`);

          // Delete existing resume data if any
          await prisma.resume.deleteMany({
            where: { candidateId },
          });

          // Create new resume with all related data
          await prisma.resume.create({
            data: {
              candidateId,
              name: parsedResume.name,
              email: parsedResume.email,
              phone: parsedResume.phone,
              skills: parsedResume.skills || [],
              experience: {
                create: (parsedResume.experience || []).map((exp: any) => ({
                  company: exp.company,
                  role: exp.role,
                  description: exp.description,
                  startDate: exp.start_date,
                  endDate: exp.end_date,
                })),
              },
              education: {
                create: (parsedResume.education || []).map((edu: any) => ({
                  institution: edu.institution,
                  degree: edu.degree,
                  fieldOfStudy: edu.field_of_study,
                  startDate: edu.start_date,
                  endDate: edu.end_date,
                })),
              },
              projects: {
                create: (parsedResume.projects || []).map((proj: any) => ({
                  name: proj.name,
                  description: proj.description,
                  technologies: proj.technologies || [],
                  startDate: proj.start_date,
                  endDate: proj.end_date,
                })),
              },
            },
          });
          console.log(`Created resume record for candidate ${candidateId} with experience, education, and projects`);

          // Fetch the complete resume data to return
          const resumeData = await prisma.resume.findUnique({
            where: { candidateId },
            include: {
              experience: true,
              education: true,
              projects: true,
            },
          });

          return res.status(200).json({
            success: true,
            message: "Resume uploaded and parsed successfully",
            data: parsedResume,
            resumeData: resumeData,
          });
        }
      } catch (updateError) {
        console.error("Error updating candidate:", updateError);
        // Don't fail the request if update fails, just log it
      }
    }

    return res.status(200).json({
      success: true,
      message: "Resume uploaded and parsed successfully",
      data: parsedResume,
    });
  } catch (error) {
    console.error("Error processing resume:", error);

    return res.status(500).json({
      success: false,
      message: "Resume processing failed",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};