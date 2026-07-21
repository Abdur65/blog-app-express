const FIND_BY_EMAIL = `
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
const FIND_BY_UUID = `
    SELECT
      uuid AS id,
      name,
      email,
      created_at AS createdAt,
      updated_at AS updatedAt
    FROM users
    WHERE uuid = ?;
  `;

const CREATE_USER = `
    INSERT INTO users (uuid, name, email, password_hash)
    VALUES (?, ?, ?, ?);
`;

export const userQuery = {
  FIND_BY_EMAIL,
  FIND_BY_UUID,
  CREATE_USER,
};
