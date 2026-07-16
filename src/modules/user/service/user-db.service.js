import { queries } from "../query/user.query.js";
import { db } from "../../../db/mysql/mysql.connection.js";

export async function findUserByEmail (email) {
    const query = queries.findByEmail;

    const [rows] = await db.execute(query, [email]);

    return rows[0] ? rows[0] : null;

}

export async function findUserById(id) {
    const query = queries.findById;

    const [rows] = await db.execute(query, [id]);

    return rows[0] ? rows[0] : null;
}

export async function createUser({name, email, passwordHash}) {
    const query = queries.createUser;

    const [results] = await db.execute(query, [name, email, passwordHash]);

    return results.insertId;
}