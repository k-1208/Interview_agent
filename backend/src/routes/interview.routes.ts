import { Router } from 'express';
import {
	createInterview,
	resolveInterview,
	resolveInterviewToken,
	createLivekitAccessToken,
} from '../controller/interview.controller.js';

const router = Router();

// POST /api/interviews - Create interview link
router.post('/', createInterview);
// POST /api/interviews/resolve-token/:token - Resolve interview token and get interview details
router.post('/resolve-token/:token', resolveInterviewToken);
// POST /api/interviews/livekit-token - Create LiveKit token from interview details
router.post('/livekit-token', createLivekitAccessToken);

export default router;
