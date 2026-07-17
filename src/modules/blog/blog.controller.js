import {
  createBlog as createBlogService,
  deleteBlog as deleteBlogService,
  getBlogById as getBlogByIdService,
  getBlogs as getBlogsService,
  updateBlog as updateBlogService,
} from "./blog.service.js";

export async function createBlog(req, res, next) {
  try {

    const blog = await createBlogService({
      ...req.validated.body,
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
    const blog = await getBlogByIdService(req.validated.params.id);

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
    const blog = await updateBlogService({
      blogId: req.validated.params.id,
      userId: req.auth.userId,
      updates: req.validated.body,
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
    await deleteBlogService({
      blogId: req.validated.params.id,
      userId: req.auth.userId,
    });

    return res.status(204).send();
  } catch (error) {
    next(error);
  }
}
