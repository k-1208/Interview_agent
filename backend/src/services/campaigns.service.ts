import { ExperienceLevel, LocationType, JobType, CampaignStatus } from '../../generated/prisma/enums.js';
import { prisma } from '../utils/primsaClient.js';
import { createInterviewLinkForCandidate } from './interview.service.js';
import { sendInterviewEmail } from './email.service.js';

interface CandidateData {
  name?: string;
  email?: string;
  phone?: string;
  resumeUrl?: string;
}

interface CreateCampaignData {
  recruiterId: string;
  campaignName: string;
  jobTitle: string;
  jobDescription?: string;
  jobType: JobType;
  location: LocationType;
  country?: string;
  city?: string;
  state?: string;
  experienceLevel: ExperienceLevel;
  salary?: string;
  discloseCompensation?: boolean;
  clientName?: string;
  discloseClient?: boolean;
  clientDescription?: string;
  requiredSkills?: string[];
  desiredSkills?: string[];
  interviewQuestions?: string[];
  startDate?: Date;
  endDate?: Date;
  candidates?: CandidateData[];
}

export const createNewCampaign = async (data: CreateCampaignData) => {
  const existingCampaign = await prisma.campaign.findFirst({
    where: {
      recruiterId: data.recruiterId,
      campaignName: data.campaignName,
    },
  });

  if (existingCampaign) {
    throw new Error('Campaign name already exists for this recruiter');
  }

  if (data.candidates && data.candidates.length === 0) {
    throw new Error('Campaign must have at least one candidate');
  }

  const campaign = await prisma.campaign.create({
    data: {
      recruiterId: data.recruiterId,
      campaignName: data.campaignName,
      jobTitle: data.jobTitle,
      jobDescription: data.jobDescription,
      jobType: data.jobType,
      location: data.location,
      country: data.country,
      city: data.city,
      state: data.state,
      experienceLevel: data.experienceLevel,
      status: CampaignStatus.initialized,
      salary: data.salary,
      discloseCompensation: data.discloseCompensation,
      clientName: data.clientName,
      discloseClient: data.discloseClient,
      clientDescription: data.clientDescription,
      requiredSkills: data.requiredSkills,
      desiredSkills: data.desiredSkills,
      interviewQuestions: data.interviewQuestions,
      startDate: data.startDate,
      endDate: data.endDate,
      candidates: data.candidates
        ? {
            create: data.candidates,
          }
        : undefined,
    },
    include: {
      candidates: true,
      recruiter: {
        select: {
          id: true,
          email: true,
          name: true,
        },
      },
    },
  });

  // Create interview links and send emails to all candidates
  if (campaign.candidates && campaign.candidates.length > 0) {
    const emailPromises = campaign.candidates.map(async (candidate) => {
      try {
        // Create interview link for the candidate
        const { interviewUrl } = await createInterviewLinkForCandidate(
          candidate.id,
          campaign.id
        );

        // Send interview email to the candidate
        if (candidate.email) {
          await sendInterviewEmail(
            candidate.email,
            candidate.name || 'Candidate',
            interviewUrl,
            campaign.campaignName,
            campaign.jobTitle,
            candidate.id,
            campaign.id
          );
          console.log(`Interview email sent to ${candidate.email}`);
        }
      } catch (error) {
        console.error(`Failed to send interview email to candidate ${candidate.id}:`, error);
        // Continue with other candidates even if one fails
      }
    });

    // Wait for all emails to be sent
    await Promise.allSettled(emailPromises);
  }

  return campaign;
};

export const getAllCampaigns = async (recruiterId?: string) => {
  const campaigns = await prisma.campaign.findMany({
    where: recruiterId ? { recruiterId } : {},
    select: {
      id: true,
      campaignName: true,
      jobTitle: true,
      location: true,
      clientName: true,
      _count: {
        select: {
          candidates: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return campaigns;
};

export const generateQuestions = async (campaignId: string) => {

}

