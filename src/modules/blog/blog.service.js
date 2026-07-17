import { AppError } from "../../common/errors/app-error.js";
import {
  createBlogRecord,
  deleteBlogRecord,
  findAllBlogs,
  findBlogById,
  updateBlogRecord,
} from "./service/blog-db.service.js";

export async function createBlog({ title, content, authorId }) {
  const blogId = await createBlogRecord({
    title,
    content,
    authorId,
  });

  const blog = await findBlogById(blogId);

  if (!blog) {
    throw new AppError("Blog was created but could not be retrieved", 500);
  }

  return blog;
}

export async function getBlogs() {
  return findAllBlogs();
}

export async function getBlogById(blogId) {
  const blog = await findBlogById(blogId);

  if (!blog) {
    throw new AppError("Blog not found", 404);
  }

  return blog;
}

export async function updateBlog({ blogId, userId, updates }) {
  const blog = await findBlogById(blogId);

  if (!blog) {
    throw new AppError("Blog not found", 404);
  }

  if (blog.authorId !== userId) {
    throw new AppError("You are not allowed to update this blog", 403);
  }

  await updateBlogRecord(blogId, updates);

  return getBlogById(blogId);
}

export async function deleteBlog({ blogId, userId }) {
  const blog = await findBlogById(blogId);

  if (!blog) {
    throw new AppError("Blog not found", 404);
  }

  if (blog.authorId !== userId) {
    throw new AppError("You are not allowed to delete this blog", 403);
  }

  const affectedRows = await deleteBlogRecord(blogId);

  if (affectedRows === 0) {
    throw new AppError("Blog could not be deleted", 500);
  }
}
