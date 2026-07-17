import { blogQueries } from "../query/blog.query.js";
import { db } from "../../../db/mysql/mysql.connection.js";
import { queries } from "../../user/query/user.query.js";

export async function createBlogRecord({ title, content, authorId }) {
  const query = blogQueries.createBlog;

  const response = await db.execute(query, [title, content, authorId]);
  const results = response[0];

  return results.insertId;
}

export async function findBlogById(blogId) {
  const query = blogQueries.findBlogById;

  const response = await db.execute(query, [blogId]);
  const rows = response[0];

  if (rows && rows.length > 0) {
    return rows[0];
  } else {
    return null;
  }
}

export async function findAllBlogs() {
  const query = blogQueries.findAllBlogs;

  const response = await db.execute(query);
  const rows = response[0];

  if (rows && rows.length > 0) {
    return rows;
  } else {
    return null;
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
    query = blogQueries.updateBlogTitleAndContent;
    values = [title, content, blogId];
  } else if (hasTitle) {
    query = blogQueries.updateBlogTitle;
    values = [title, blogId];
  } else if (hasContent) {
    query = blogQueries.updateBlogContent;
    values = [content, blogId];
  }

  const response = await db.execute(query, values);
  const result = response[0];

  return result.affectedRows;
}

export async function deleteBlogRecord(blogId) {
  const query = blogQueries.deleteBlog;

  const response = await db.execute(query, [blogId]);
  const result = response[0];

  return result.affectedRows;
}
