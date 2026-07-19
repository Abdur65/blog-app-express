import { Router } from 'express';
import { authenticate } from '../auth/auth.middleware.js';
import { blogController } from './blog.controller.js';
import {
  validateBlogId,
  validateCreateBlogInput,
  validateUpdateBlogInput,
} from './blog.validation.js';
import {
  validateBody,
  validateParams,
} from '../../common/middleware/validation.middleware.js';

export const blogRouter = Router();

blogRouter.get('/', blogController.getBlogs);
blogRouter.get(
  '/:id',
  validateParams({ id: validateBlogId }),
  blogController.getBlogById,
);

blogRouter.post(
  '/',
  authenticate,
  validateBody(validateCreateBlogInput),
  blogController.createBlog,
);
blogRouter.patch(
  '/:id',
  authenticate,
  validateParams({ id: validateBlogId }),
  validateBody(validateUpdateBlogInput),
  blogController.updateBlog,
);
blogRouter.delete(
  '/:id',
  authenticate,
  validateParams({ id: validateBlogId }),
  blogController.deleteBlog,
);
