const findByEmail = `
    SELECT
      uuid AS id,
      name,
      email,
      password_hash AS passwordHash,
      created_at AS createdAt,
      updated_at AS updatedAt
    FROM users
    WHERE email = ?;
  `;
const findByUuid = `
    SELECT
      uuid AS id,
      name,
      email,
      created_at AS createdAt,
      updated_at AS updatedAt
    FROM users
    WHERE uuid = ?;
  `;

const createUser = `
    INSERT INTO users (uuid, name, email, password_hash)
    VALUES (?, ?, ?, ?);
`;

export const queries = {
  findByEmail,
  findByUuid,
  createUser,
};
