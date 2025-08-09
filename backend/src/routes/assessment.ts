import { Router } from 'express';
import { startAssessment, getCurrentAssessment, getAssessmentHistory } from '../controllers/assessmentController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All assessment routes require authentication
router.use(authenticateToken);

router.post('/start', startAssessment);
router.get('/current', getCurrentAssessment);
router.get('/history', getAssessmentHistory);

export default router;
