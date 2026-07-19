import { AppError } from "../../common/errors/app-error.js";
  import {
    createBlogRecord,
    deleteBlogRecord,
    findAllBlogs,
    findBlogById,
    updateBlogRecord,
  } from "./service/blog-db.service.js";

  class BlogService {
    constructor(blogRepository = {}) {
      this.createBlogRecord = blogRepository.createBlogRecord || createBlogRecord;
      this.deleteBlogRecord = blogRepository.deleteBlogRecord || deleteBlogRecord;
      this.findAllBlogs = blogRepository.findAllBlogs || findAllBlogs;
      this.findBlogById = blogRepository.findBlogById || findBlogById;
      this.updateBlogRecord = blogRepository.updateBlogRecord || updateBlogRecord;
    }

    async createBlog({ title, content, authorId }) {
      const blogId = await this.createBlogRecord({
        title,
        content,
        authorId,
      });

      const blog = await this.findBlogById(blogId);

      if (!blog) {
        throw new AppError("Blog was created but could not be retrieved", 500);
      }

      return blog;
    }

    async getBlogs() {
      return this.findAllBlogs();
    }

    async getBlogById(blogId) {
      const blog = await this.findBlogById(blogId);

      if (!blog) {
        throw new AppError("Blog not found", 404);
      }

      return blog;
    }

    async updateBlog({ blogId, userId, updates }) {
      const blog = await this.findBlogById(blogId);

      if (!blog) {
        throw new AppError("Blog not found", 404);
      }

      if (blog.authorId !== userId) {
        throw new AppError("You are not allowed to update this blog", 403);
      }

      await this.updateBlogRecord(blogId, updates);

      return this.getBlogById(blogId);
    }

    async deleteBlog({ blogId, userId }) {
      const blog = await this.findBlogById(blogId);

      if (!blog) {
        throw new AppError("Blog not found", 404);
      }

      if (blog.authorId !== userId) {
        throw new AppError("You are not allowed to delete this blog", 403);
      }

      const affectedRows = await this.deleteBlogRecord(blogId);

      if (affectedRows === 0) {
        throw new AppError("Blog could not be deleted", 500);
      }
    }
  }

  export const blogService = new BlogService();
  export { BlogService }