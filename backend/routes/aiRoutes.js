import express from 'express';
import { generateWebsiteContent } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/generate', protect, generateWebsiteContent);

export default router;
