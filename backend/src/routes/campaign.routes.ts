import { Router } from 'express';
import { createCampaign, getCampaigns, getCampaignById } from '../controller/campaigns.controller.js';

const router = Router();

// GET /api/campaigns - Get all campaigns (optionally filter by recruiterId)
router.get('/', getCampaigns);

// GET /api/campaigns/:campaignId - Get a specific campaign with candidates
router.get('/:campaignId', getCampaignById);

// POST /api/campaigns - Create a new campaign
router.post('/', createCampaign);

export default router;
