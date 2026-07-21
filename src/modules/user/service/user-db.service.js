import { queries } from '../query/user.query.js';
import { db } from '../../../db/mysql/mysql.connection.js';

export async function findUserByEmail(email) {
  const query = queries.findByEmail;

  const response = await db.execute(query, [email]);
  const rows = response[0];

  return rows.length > 0 ? rows[0] : null;
}

export async function findUserByUuid(uuid) {
  const query = queries.findByUuid;

  const response = await db.execute(query, [uuid]);
  const rows = response[0];

  return rows.length > 0 ? rows[0] : null;
}

export async function createUser({ id, name, email, passwordHash }) {
  const query = queries.createUser;

  await db.execute(query, [id, name, email, passwordHash]);

  return id;
}
