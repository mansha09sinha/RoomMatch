import express from 'express';
import { getMessages, saveMessage } from '../controllers/chatController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/:userId').get(protect, getMessages);
router.route('/').post(protect, saveMessage);

export default router;
