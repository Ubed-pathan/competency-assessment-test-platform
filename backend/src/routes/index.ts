import { Router } from 'express';
import authRoutes from './auth';
import assessmentRoutes from './assessment';

const router = Router();

router.use('/auth', authRoutes);
router.use('/assessment', assessmentRoutes);

export default router;
