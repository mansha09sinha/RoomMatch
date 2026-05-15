import express from 'express';
import { createOrUpdateRoommateProfile, getRoommates, deleteRoommateProfile } from '../controllers/roommateController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, createOrUpdateRoommateProfile).get(getRoommates);
router.route('/:id').delete(protect, deleteRoommateProfile);

export default router;
