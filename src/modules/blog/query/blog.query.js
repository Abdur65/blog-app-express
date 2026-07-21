const CREATE_BLOG = `
    INSERT INTO blogs (title, content, author_id, author_uuid)
    SELECT ?, ?, id, uuid
    FROM users
    WHERE uuid = ?;
  `;

const FIND_ALL_BLOGS = `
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

const FIND_BLOG_BY_ID = `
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

const UPDATE_BLOG_TITLE = `
    UPDATE blogs
    SET title = ?
    WHERE id = ?;
  `;

const UPDATE_BLOG_CONTENT = `
    UPDATE blogs
    SET content = ?
    WHERE id = ?;
  `;

const UPDATE_BLOG_TITLE_AND_CONTENT = `
    UPDATE blogs
    SET
      title = ?,
      content = ?
    WHERE id = ?;
  `;

const DELETE_BLOG = `
    DELETE FROM blogs
    WHERE id = ?;
  `;

export const blogQuery = {
  CREATE_BLOG,
  FIND_ALL_BLOGS,
  FIND_BLOG_BY_ID,
  UPDATE_BLOG_TITLE,
  UPDATE_BLOG_CONTENT,
  UPDATE_BLOG_TITLE_AND_CONTENT,
  DELETE_BLOG,
};
