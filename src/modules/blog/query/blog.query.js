const createBlog = `
    INSERT INTO blogs (
    title,
    content,
    author_id)
    VALUES (?, ?, ?);
`

const findAllBlogs = `
    SELECT 
        blogs.id,
        blogs.title, 
        blogs.content,
        blogs.author_id AS authorId,
        blogs.created_at AS createdAt,
        blogs.updated_at AS updatedAt,
        users.name as authorName
    FROM blogs
    INNER JOIN users
    ON users.id=blogs.author_id
    ORDER BY blogs.created_at DESC, blogs.id DESC;
`

const findBlogById = `
    SELECT 
        blogs.id,
        blogs.title, 
        blogs.content,
        blogs.author_id AS authorId,
        blogs.created_at AS createdAt,
        blogs.updated_at AS updatedAt,
        users.name as authorName
    FROM blogs
    INNER JOIN users
    ON users.id=blogs.author_id
    WHERE blogs.id = ?;
`

const updateBlogTitle = `
    UPDATE blogs
    SET title = ?
    WHERE id = ?;
`

const updateBlogContent = `
    UPDATE blogs
    SET content = ?
    WHERE id = ?;
`

const updateBlogTitleAndContent = `
    UPDATE blogs
    SET 
        title = ?,
        content = ?
    WHERE id = ?;
`

const deleteBlog = `
    DELETE FROM blogs
    WHERE id = ?;
`

export const blogQueries = {
    createBlog,
    findAllBlogs,
    findBlogById,
    updateBlogTitle,
    updateBlogContent,
    updateBlogTitleAndContent,
    deleteBlog
}