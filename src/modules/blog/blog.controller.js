import { blogService } from "./blog.service.js";

  class BlogController {
    constructor(blogService) {
      this.blogService = blogService;

      this.createBlog = this.createBlog.bind(this);
      this.getBlogs = this.getBlogs.bind(this);
      this.getBlogById = this.getBlogById.bind(this);
      this.updateBlog = this.updateBlog.bind(this);
      this.deleteBlog = this.deleteBlog.bind(this);
    }

    async createBlog(req, res, next) {
      try {
        const blog = await this.blogService.createBlog({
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

    async getBlogs(req, res, next) {
      try {
        const blogs = await this.blogService.getBlogs();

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

    async getBlogById(req, res, next) {
      try {
        const blog = await this.blogService.getBlogById(req.validated.params.id);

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

    async updateBlog(req, res, next) {
      try {
        const blog = await this.blogService.updateBlog({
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

    async deleteBlog(req, res, next) {
      try {
        await this.blogService.deleteBlog({
          blogId: req.validated.params.id,
          userId: req.auth.userId,
        });

        return res.status(204).send();
      } catch (error) {
        next(error);
      }
    }
  }

  export const blogController = new BlogController(blogService);
  export { BlogController };