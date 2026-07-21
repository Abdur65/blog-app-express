import { AppError } from '../../common/errors/app-error.js';
import { verifyAccessToken } from './auth-token.service.js';

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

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
    const userId = payload.sub;

    if (typeof userId !== 'string' || !UUID_PATTERN.test(userId)) {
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
