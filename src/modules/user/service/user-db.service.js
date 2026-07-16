import { queries } from "../query/user.query.js";
import { db } from "../../../db/mysql/mysql.connection.js";

export async function findUserByEmail(email) {
  const query = queries.findByEmail;

  const response = await db.execute(query, [email]);
  const rows = response[0];

  if (rows && rows.length > 0) {
    return rows[0]; // Return the first record
  } else {
    return null;
  }
}

export async function findUserById(id) {
  const query = queries.findById;

  const response = await db.execute(query, [id]);
  const rows = response[0];

  if (rows && rows.length > 0) {
    return rows[0]; // Return the first record
  } else {
    return null;
  }
}

export async function createUser({ name, email, passwordHash }) {
  const query = queries.createUser;

  const response = await db.execute(query, [name, email, passwordHash]);
  const results = response[0];

  return results.insertId;
}



// {
//   fieldCount: 0,
//   affectedRows: 1,
//   insertId: 0,
//   serverStatus: 34,
//   warningCount: 0,
//   message: '',
//   protocol41: true,
//   changedRows: 0
// }