import { createUser, findUserByEmail, findUserById } from "../user/service/user-db.service.js";
import bcrypt from 'bcrypt';
import {AppError} from "../../common/errors/app-error.js"
import { generateAccessToken } from "./auth-token.service.js";

const SALT_ROUNDS = 10

export async function registerUser({ name, email, password }) {
    const cleanedEmail = email.trim().toLowerCase();
    const cleanedName = name.trim();

    const userExists = await findUserByEmail(cleanedEmail);

    if(userExists){
        throw new AppError("Email is already registered", 409)
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const userId = await createUser({
        name: cleanedName,
        email: cleanedEmail,
        passwordHash
    })

    return {
        id: userId,
        name: cleanedName,
        email: cleanedEmail
    }
}

export async function loginUser({ email, password }) {
    const cleanedEmail = email.trim().toLowerCase();

    const user = await findUserByEmail(cleanedEmail);
    
    if(!user){
        throw new AppError("Invalid email or password", 401)
    }
    
    const passMatch = await bcrypt.compare(password, user.passwordHash)

    if(!passMatch) {
        throw new AppError("Invalid email or password", 401)
    }
    
    const safeUser = {
        id: user.id,
        name: user.name,
        email: user.email,
    }

    const accessToken = await generateAccessToken(safeUser);

    return {
        user: safeUser,
        accessToken
    }

}

export async function getCurrentUser(userId) {
    const user = await findUserById(userId);

    if(!user) {
        throw new AppError("Authenticated user no longer exists", 401);
    }

    return user
}


