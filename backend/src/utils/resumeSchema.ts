import { z } from "zod";

export const educationSchema = z.object({
  institution: z.string(),
  degree: z.string().nullable(),
  field_of_study: z.string().nullable(),
  start_date: z.string().nullable(),
  end_date: z.string().nullable(),
});

export const experienceSchema = z.object({
  company: z.string(),
  role: z.string(),
  description: z.string().nullable(),
  start_date: z.string().nullable(),
  end_date: z.string().nullable(),
});

export const projectSchema = z.object({
  name: z.string(),
  description: z.string().nullable(),
  technologies: z.array(z.string()).optional(),
  start_date: z.string().nullable(),
  end_date: z.string().nullable(),
});

export const skillsSchema = z.array(z.string());

export const resumeSchema = z.object({
  name: z.string(),
  email: z.string(),
  phone: z.string().nullable(),
  education: z.array(educationSchema),
  experience: z.array(experienceSchema),
  projects: z.array(projectSchema),
  skills: skillsSchema,
});

export type Resume = z.infer<typeof resumeSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Skills = z.infer<typeof skillsSchema>;