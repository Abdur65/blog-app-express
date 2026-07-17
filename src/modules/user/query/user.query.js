const findByEmail = `
    SELECT id, name, email, password_hash AS passwordHash, created_at AS createdAt, updated_at AS updatedAt
    FROM users
    WHERE email = ?;
`

const findById = `
    SELECT id, name, email, created_at AS createdAt, updated_at AS updatedAt
    FROM users
    WHERE id = ?;
`

const createUser = `
    INSERT INTO users (name, email, password_hash) 
    VALUES (?, ?, ?);
`

export const queries = {
    findByEmail,
    findById,
    createUser,
}