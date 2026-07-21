import { userQuery } from '../query/user.query.js';
import { db } from '../../../db/mysql/mysql.connection.js';

export async function findUserByEmail(email) {
  const query = userQuery.FIND_BY_EMAIL;

  const response = await db.execute(query, [email]);
  const rows = response[0];

  return rows.length > 0 ? rows[0] : null;
}

export async function findUserByUuid(uuid) {
  const query = userQuery.FIND_BY_UUID;

  const response = await db.execute(query, [uuid]);
  const rows = response[0];

  return rows.length > 0 ? rows[0] : null;
}

export async function createUser({ id, name, email, passwordHash }) {
  const query = userQuery.CREATE_USER;

  await db.execute(query, [id, name, email, passwordHash]);

  return id;
}
