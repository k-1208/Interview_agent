import type { Request, Response } from 'express';
import {
  createInterviewLink,
  resolveInterviewToken as resolveInterviewTokenService,
  createLivekitAccessTokenFromDetails,
} from '../services/interview.service.js';

export const createInterview = async (req: Request, res: Response) => {
  try {
    await createInterviewLink(req, res);
  } catch (error) {
    console.error('Error creating interview:', error);
    res.status(500).json({ error: 'Failed to create interview link' });
  }
};

export const createLivekitAccessToken = async (req: Request, res: Response) => {
  try {
    await createLivekitAccessTokenFromDetails(req, res);
  } catch (error) {
    console.error('Error creating LiveKit access token:', error);
    res.status(500).json({ error: 'Failed to create LiveKit access token' });
  }
};

export const resolveInterviewToken = async (req: Request, res: Response) => {
  try {
    await resolveInterviewTokenService(req, res);
  } catch (error) {
    console.error('Error resolving interview token:', error);
    res.status(500).json({ error: 'Failed to resolve interview token' });
  }
};

export const resolveInterview = async (req: Request, res: Response) => {
  try {
    await resolveInterviewTokenService(req, res);
  } catch (error) {
    console.error('Error resolving interview link:', error);
    res.status(500).json({ error: 'Failed to resolve interview link' });
  }
};
