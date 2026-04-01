import type { Request, Response } from 'express';
import { createNewCampaign, getAllCampaigns } from '../services/campaigns.service.js';
import { prisma } from '../utils/primsaClient.js';

export const createCampaign = async (req: Request, res: Response) => {
  try {
    const {
      recruiterId,
      campaignName,
      jobTitle,
      jobDescription,
      jobType,
      location,
      country,
      city,
      state,
      experienceLevel,
      salary,
      discloseCompensation,
      clientName,
      discloseClient,
      clientDescription,
      requiredSkills,
      desiredSkills,
      interviewQuestions,
      startDate,
      endDate,
      candidates,
    } = req.body;

    // Validate required fields
    if (!recruiterId || !campaignName || !jobTitle || !jobType || !location || !experienceLevel) {
      return res.status(400).json({
        error: 'Missing required fields: recruiterId, campaignName, jobTitle, jobType, location, experienceLevel',
      });
    }

    // Validate candidates if provided
    if (candidates && (!Array.isArray(candidates) || candidates.length === 0)) {
      return res.status(400).json({
        error: 'Candidates must be a non-empty array',
      });
    }

    const campaignData = {
      recruiterId,
      campaignName,
      jobTitle,
      jobDescription,
      jobType,
      location,
      country,
      city,
      state,
      experienceLevel,
      salary,
      discloseCompensation,
      clientName,
      discloseClient,
      clientDescription,
      requiredSkills,
      desiredSkills,
      interviewQuestions,
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined,
      candidates,
    };

    const campaign = await createNewCampaign(campaignData);

    return res.status(201).json({
      message: 'Campaign created successfully',
      data: campaign,
    });
  } catch (error: any) {
    console.error('Error creating campaign:', error);
    
    if (error.message === 'Campaign name already exists for this recruiter') {
      return res.status(409).json({ error: error.message });
    }

    return res.status(500).json({
      error: 'Failed to create campaign',
      details: error.message,
    });
  }
};

export const getCampaigns = async (req: Request, res: Response) => {
  try {
    const { recruiterId } = req.query;
    const campaigns = await getAllCampaigns(recruiterId as string);
    
    return res.status(200).json({
      message: 'Campaigns retrieved successfully',
      data: campaigns,
    });
  } catch (error: any) {
    console.error('Error fetching campaigns:', error);
    return res.status(500).json({
      error: 'Failed to fetch campaigns',
      details: error.message,
    });
  }
};

export const getCampaignById = async (req: Request, res: Response) => {
  try {
    const { campaignId } = req.params;

    const campaign = await prisma.campaign.findUnique({
      where: {
        id: campaignId,
      },
      include: {
        candidates: {
          include: {
            interviews: true,
          },
        },
      },
    });

    if (!campaign) {
      return res.status(404).json({
        error: 'Campaign not found',
      });
    }

    return res.status(200).json({
      message: 'Campaign retrieved successfully',
      data: campaign,
    });
  } catch (error: any) {
    console.error('Error fetching campaign:', error);
    return res.status(500).json({
      error: 'Failed to fetch campaign',
      details: error.message,
    });
  }
};


