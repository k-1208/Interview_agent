import { prisma } from "../utils/primsaClient.js";
import type { Request, Response } from "express";

export const getCandidateDetails = async (candidateId: string, campaignId: string) => {
  const candidate = await prisma.candidate.findFirst({
    where: {
      id: candidateId,
      campaignId: campaignId,
    },
    select: {
      id: true,
      campaignId: true,
      name: true,
      email: true,
      phone: true,
      resumeUrl: true,
      resumeUploaded: true,
      status: true,
      createdAt: true,
      updatedAt: true,
      campaign: {
        select: {
          id: true,
          campaignName: true,
          jobTitle: true,
          jobDescription: true,
          jobType: true,
          location: true,
          experienceLevel: true,
          country: true,
          city: true,
          state: true,
          salary: true,
          discloseCompensation: true,
          clientName: true,
          discloseClient: true,
          requiredSkills: true,
          desiredSkills: true,
        },
      },
      resume: {
        include: {
          experience: {
            orderBy: { startDate: 'desc' },
          },
          education: {
            orderBy: { startDate: 'desc' },
          },
          projects: {
            orderBy: { startDate: 'desc' },
          },
        },
      },
      interviews: {
        include: {
          responses: true,
          summary: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      },
      emails: {
        orderBy: {
          createdAt: 'desc',
        },
      },
    },
  });

  return candidate;
};


