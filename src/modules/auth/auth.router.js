import { Router } from 'express';
import { authController } from './auth.controller.js';
import { authenticate } from './auth.middleware.js';
import { validateBody } from '../../common/middleware/validation.middleware.js';
import {
  validateLoginInput,
  validateRegistrationInput,
} from './auth.validation.js';

export const authRouter = Router();

authRouter.post(
  '/register',
  validateBody(validateRegistrationInput),
  authController.register,
);
authRouter.post(
  '/login',
  validateBody(validateLoginInput),
  authController.login,
);
authRouter.get('/me', authenticate, authController.getMe);
