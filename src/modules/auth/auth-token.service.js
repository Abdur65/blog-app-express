import jwt from 'jsonwebtoken'
import { env } from '../../config/env.config.js'
import { AppError } from '../../common/errors/app-error.js';

export function generateAccessToken(user) {

    const payload = {
        sub: user.id,
        email: user.email
    }

    return jwt.sign(
        payload,
        env.jwt.secret,
        {
            expiresIn: env.jwt.expiresIn
        }
    );
}

export function verifyAccessToken(token) {
    try {
        return jwt.verify(token, env.jwt.secret);
    } catch (error) {
        throw new AppError("Invalid or expired token", 401);
    }
}