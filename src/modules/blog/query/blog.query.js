const createBlog = `
    INSERT INTO blogs (title, content, author_id, author_uuid)
    SELECT ?, ?, id, uuid
    FROM users
    WHERE uuid = ?;
  `;

const findAllBlogs = `
    SELECT
      blogs.id,
      blogs.title,
      blogs.content,
      blogs.author_uuid AS authorId,
      blogs.created_at AS createdAt,
      blogs.updated_at AS updatedAt,
      users.name AS authorName
    FROM blogs
    INNER JOIN users
      ON users.uuid = blogs.author_uuid
    ORDER BY blogs.created_at DESC, blogs.id DESC;
  `;

const findBlogById = `
    SELECT
      blogs.id,
      blogs.title,
      blogs.content,
      blogs.author_uuid AS authorId,
      blogs.created_at AS createdAt,
      blogs.updated_at AS updatedAt,
      users.name AS authorName
    FROM blogs
    INNER JOIN users
      ON users.uuid = blogs.author_uuid
    WHERE blogs.id = ?;
  `;

const updateBlogTitle = `
    UPDATE blogs
    SET title = ?
    WHERE id = ?;
  `;

const updateBlogContent = `
    UPDATE blogs
    SET content = ?
    WHERE id = ?;
  `;

const updateBlogTitleAndContent = `
    UPDATE blogs
    SET
      title = ?,
      content = ?
    WHERE id = ?;
  `;

const deleteBlog = `
    DELETE FROM blogs
    WHERE id = ?;
  `;

export const blogQueries = {
  createBlog,
  findAllBlogs,
  findBlogById,
  updateBlogTitle,
  updateBlogContent,
  updateBlogTitleAndContent,
  deleteBlog,
};
