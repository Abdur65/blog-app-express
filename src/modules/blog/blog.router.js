import { Router } from "express";

import { authenticate } from "../auth/auth.middleware.js";

import {
  createBlog,
  deleteBlog,
  getBlogById,
  getBlogs,
  updateBlog
} from "./blog.controller.js";

export const blogRouter = Router();

blogRouter.get("/", getBlogs);
blogRouter.get("/:id", getBlogById);

blogRouter.post("/", authenticate, createBlog);
blogRouter.patch("/:id", authenticate, updateBlog);
blogRouter.delete("/:id", authenticate, deleteBlog);