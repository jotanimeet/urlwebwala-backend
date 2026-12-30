import express from 'express';
import authRoutes from '../auth/auth.route.ts';
import blogRoute from '../blog/blog.route.ts';


const router = express.Router();

router.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

router.use('/auth', authRoutes);
router.use('/blogs', blogRoute);
router.use('/blog', blogRoute);

export default router;
