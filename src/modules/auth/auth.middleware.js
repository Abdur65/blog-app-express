import { AppError } from '../../common/errors/app-error.js';
import { verifyAccessToken } from './auth-token.service.js';

export function authenticate(req, res, next) {
  try {
    const authorizationHeader = req.headers.authorization;

    if (!authorizationHeader) {
      throw new AppError('Access token is required', 401);
    }

    const [scheme, token] = authorizationHeader.split(' ');

    if (scheme !== 'Bearer' || !token) {
      throw new AppError(
        'Authorization header must use the Bearer scheme',
        401,
      );
    }

    const payload = verifyAccessToken(token);

    const userId = Number(payload.sub);

    if (!Number.isInteger(userId) || userId <= 0) {
      throw new AppError('Invalid access token', 401);
    }

    req.auth = {
      userId,
    };

    next();
  } catch (error) {
    next(error);
  }
}
