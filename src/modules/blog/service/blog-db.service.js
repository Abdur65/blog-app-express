import { blogQuery } from '../query/blog.query.js';
import { db } from '../../../db/mysql/mysql.connection.js';

export async function createBlogRecord({ title, content, authorId }) {
  const query = blogQuery.CREATE_BLOG;

  const [result] = await db.execute(query, [title, content, authorId]);

  return result.affectedRows === 1 ? result.insertId : null;
}

export async function findBlogById(blogId) {
  const query = blogQuery.FIND_BLOGS_BY_ID;

  const response = await db.execute(query, [blogId]);
  const rows = response[0];

  if (rows && rows.length > 0) {
    return rows[0];
  } else {
    return null;
  }
}

export async function findAllBlogs() {
  const query = blogQuery.FIND_ALL_BLOGS;

  const response = await db.execute(query);
  const rows = response[0];

  if (rows && rows.length > 0) {
    return rows;
  } else {
    return [];
  }
}

export async function updateBlogRecord(blogId, updates) {
  const title = updates.title;
  const content = updates.content;
  const hasTitle = title !== undefined;
  const hasContent = content !== undefined;

  let query;
  let values;

  if (hasTitle && hasContent) {
    query = blogQuery.UPDATE_BLOG_TITLE_AND_CONTENT;
    values = [title, content, blogId];
  } else if (hasTitle) {
    query = blogQuery.UPDATE_BLOG_TITLE;
    values = [title, blogId];
  } else if (hasContent) {
    query = blogQuery.UPDATE_BLOG_CONTENT;
    values = [content, blogId];
  }

  const response = await db.execute(query, values);
  const result = response[0];

  return result.affectedRows;
}

export async function deleteBlogRecord(blogId) {
  const query = blogQuery.DELETE_BLOG;

  const response = await db.execute(query, [blogId]);
  const result = response[0];

  return result.affectedRows;
}
