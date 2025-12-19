import express from 'express';
import { getStudentPerformance, addGrade } from '../controllers/studentController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/:id/performance', protect, getStudentPerformance);
router.post('/grade', protect, addGrade); // Should restrict to lecturer/admin

export default router;
