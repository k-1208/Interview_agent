import type { Request, Response } from 'express';
import { getCandidateDetails } from '../services/candidates.service.js';

export const getCandidateDetailsController = async (req: Request, res: Response) => {
  try {
    const { candidateId, campaignId } = req.params;

    const candidate = await getCandidateDetails(
      Array.isArray(candidateId) ? candidateId[0] : candidateId,
      Array.isArray(campaignId) ? campaignId[0] : campaignId
    );

    return res.status(200).json({
      message: 'Candidate details retrieved successfully',
      data: candidate,
    });
  } catch (error: any) {
    console.error('Error fetching candidate details:', error);
    return res.status(500).json({
      error: 'Failed to fetch candidate details',
      details: error.message,
    });
  }
};
