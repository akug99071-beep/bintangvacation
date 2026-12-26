import { Router } from 'express';
import blogController from '../controllers/blog.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';

const router = Router();

// Public routes
router.get('/', blogController.getBlogs.bind(blogController));
router.get('/:slug', blogController.getBlogBySlug.bind(blogController));

// Admin routes (protected)
router.post('/', authenticate, requireAdmin, blogController.createBlog.bind(blogController));
router.post('/generate', authenticate, requireAdmin, blogController.generateBlog.bind(blogController));
router.put('/:id', authenticate, requireAdmin, blogController.updateBlog.bind(blogController));
router.delete('/:id', authenticate, requireAdmin, blogController.deleteBlog.bind(blogController));

export default router;
