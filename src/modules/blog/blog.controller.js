import {
  createBlog as createBlogService,
  deleteBlog as deleteBlogService,
  getBlogById as getBlogByIdService,
  getBlogs as getBlogsService,
  updateBlog as updateBlogService,
} from "./blog.service.js";

import {
  validateBlogId,
  validateCreateBlogInput,
  validateUpdateBlogInput,
} from "./blog.validation.js";

export async function createBlog(req, res, next) {
  try {
    const blogData = validateCreateBlogInput(req.body);

    const blog = await createBlogService({
      ...blogData,
      authorId: req.auth.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Blog created successfully",
      data: {
        blog,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function getBlogs(req, res, next) {
  try {
    const blogs = await getBlogsService();

    return res.status(200).json({
      success: true,
      message: "Blogs retrieved successfully",
      data: {
        blogs,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function getBlogById(req, res, next) {
  try {
    const blogId = validateBlogId(req.params.id);

    const blog = await getBlogByIdService(blogId);

    return res.status(200).json({
      success: true,
      message: "Blog retrieved successfully",
      data: {
        blog,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function updateBlog(req, res, next) {
  try {
    const blogId = validateBlogId(req.params.id);
    const updates = validateUpdateBlogInput(req.body);

    const blog = await updateBlogService({
      blogId,
      userId: req.auth.userId,
      updates,
    });

    return res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      data: {
        blog,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteBlog(req, res, next) {
  try {
    const blogId = validateBlogId(req.params.id);

    await deleteBlogService({
      blogId,
      userId: req.auth.userId,
    });

    return res.status(204).send();
  } catch (error) {
    next(error);
  }
}
