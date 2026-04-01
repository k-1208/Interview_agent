import { GoogleGenAI } from "@google/genai";
import { zodToJsonSchema } from "zod-to-json-schema";
import { resumeSchema, type Resume } from "../utils/resumeSchema.js";

const SYSTEM_PROMPT = `
You are a resume parsing and information extraction assistant.

You will be provided with the full text content of a candidate's resume.
Your task is to extract structured information accurately and return it
strictly in valid JSON format with the EXACT structure shown below.

REQUIRED JSON STRUCTURE:
{
  "name": "Full Name",
  "email": "email@example.com",
  "phone": "+1234567890",
  "education": [
    {
      "institution": "University Name",
      "degree": "Degree Type",
      "field_of_study": "Field",
      "start_date": "YYYY-MM",
      "end_date": "YYYY-MM"
    }
  ],
  "experience": [
    {
      "company": "Company Name",
      "role": "Job Title",
      "description": "Job description",
      "start_date": "YYYY-MM",
      "end_date": "YYYY-MM"
    }
  ],
  "projects": [
    {
      "name": "Project Name",
      "description": "Project description",
      "technologies": ["tech1", "tech2"],
      "start_date": "YYYY-MM",
      "end_date": "YYYY-MM"
    }
  ],
  "skills": ["skill1", "skill2", "skill3"]
}

Rules:
- Return ONLY the JSON object, no other text
- Do not hallucinate information
- Use null for missing fields
- Normalize dates to YYYY-MM format if possible
- Sort education by start date (earliest first)
- Sort experience by end date (most recent first)
- Sort projects by start date (earliest first)
`;

export async function parseResume(resumeText: string): Promise<Resume> {
  try {
    const apiKey = process.env.GOOGLE_API_KEY;

    if (!apiKey) {
      throw new Error("GOOGLE_API_KEY environment variable is not set");
    }

    const genAI = new GoogleGenAI({ apiKey });

    const prompt = `${SYSTEM_PROMPT}\n\nResume Text:\n${resumeText}`;

    const result = await genAI.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });
    const response = await result.text;
    const text = response;

    console.log("LLM Response:", text.substring(0, 500) + "...");

    let parsed = JSON.parse(text);

    if (Array.isArray(parsed) && parsed.length > 0) {
      parsed = parsed[0];
    }

    console.log("Parsed JSON structure:", Object.keys(parsed));

    // Fix stringified arrays in the response
    for (const key of ["education", "experience", "projects"]) {
      if (typeof parsed[key] === "string") {
        try {
          parsed[key] = JSON.parse(parsed[key]);
        } catch (e) {
          parsed[key] = [];
        }
      }
    }

    // Fix skills if it's an object instead of array - flatten to simple array
    if (
      parsed.skills &&
      typeof parsed.skills === "object" &&
      !Array.isArray(parsed.skills)
    ) {
      const skillsArray: string[] = [];
      for (const category in parsed.skills) {
        if (Array.isArray(parsed.skills[category])) {
          skillsArray.push(...parsed.skills[category]);
        }
      }
      parsed.skills = skillsArray;
    }

    return resumeSchema.parse(parsed);
  } catch (error) {
    console.error("Error parsing resume with LLM:", error);
    throw new Error(
      `Failed to parse resume: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
  }
}