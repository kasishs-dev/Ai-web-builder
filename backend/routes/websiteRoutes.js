import express from 'express';
import {
  createWebsite,
  getMyWebsites,
  updateWebsite,
  deleteWebsite,
  getWebsiteById,
  getPublicWebsites,
  cloneWebsite,
} from '../controllers/websiteController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, createWebsite).get(protect, getMyWebsites);
router.get('/marketplace', getPublicWebsites);
router.post('/:id/clone', protect, cloneWebsite);
router
  .route('/:id')
  .get(protect, getWebsiteById)
  .put(protect, updateWebsite)
  .delete(protect, deleteWebsite);

export default router;
