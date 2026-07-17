import { Router } from "express";

import { authenticate } from "../auth/auth.middleware.js";

import {
  createBlog,
  deleteBlog,
  getBlogById,
  getBlogs,
  updateBlog,
} from "./blog.controller.js";

import {
  validateBlogId,
  validateCreateBlogInput,
  validateCreateBlogInput,
  validateUpdateBlogInput,
} from "./blog.validation.js";

import {
  validateBody,
  validateParams,
} from "../../common/middleware/validation.middleware.js";

export const blogRouter = Router();

blogRouter.get("/", getBlogs);
blogRouter.get("/:id", validateParams({ id: validateBlogId }), getBlogById);

blogRouter.post(
  "/",
  authenticate,
  validateBody(validateCreateBlogInput),
  createBlog,
);
blogRouter.patch(
  "/:id",
  authenticate,
  validateParams({ id: validateBlogId }),
  validateBody(validateUpdateBlogInput),
  updateBlog,
);
blogRouter.delete(
  "/:id",
  authenticate,
  validateParams({ id: validateBlogId }),
  deleteBlog,
);
