import express from 'express';
import authRoutes from '../auth/auth.route.ts';
import blogRoute from '../blog/blog.route.ts';
import projectRoute from '../project/project.route.ts'
import clientRoute from '../client/client.route.ts';


const router = express.Router();

router.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

router.use('/auth', authRoutes);
router.use('/blogs', blogRoute);
router.use('/blog', blogRoute);
router.use('/project',projectRoute)
router.use('/projects',projectRoute)
router.use('/clients', clientRoute);

export default router;
