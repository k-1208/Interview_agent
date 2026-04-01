import { Router } from 'express';
import { getCandidateDetailsController } from '../controller/candidates.controller.js';

const router = Router();

// GET /api/candidates/:candidateId/campaign/:campaignId - Get candidate details
router.get('/:candidateId/campaign/:campaignId', getCandidateDetailsController);

export default router;
