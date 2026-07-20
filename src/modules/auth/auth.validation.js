import { AppError } from '../../common/errors/app-error.js';
import { EMAIL_PATTERN } from '../../constants/constants.js';

export function validateRegistrationInput(input) {
  if (!input || typeof input !== 'object') {
    throw new AppError('Request body is required', 400);
  }

  const { name, email, password } = input;

  if (typeof name !== 'string' || !name) {
    throw new AppError('Name is required', 400);
  }

  if (typeof email !== 'string' || !email) {
    throw new AppError('Email is required', 400);
  }

  const cleanedEmail = email.trim().toLowerCase();
  const cleanedName = name.trim();

  if (!EMAIL_PATTERN.test(cleanedEmail)) {
    throw new AppError('Email format is invalid', 400);
  }

  if (typeof password !== 'string') {
    throw new AppError('Password is required', 400);
  }

  if (password.length < 8) {
    throw new AppError('Password must contain at least 8 characters', 400);
  }

  return {
    name: cleanedName,
    email: cleanedEmail,
    password,
  };
}

export function validateLoginInput(input) {
  if (!input || typeof input !== 'object') {
    throw new AppError('Request body is required', 400);
  }

  const { email, password } = input;

  if (typeof email !== 'string' || !email) {
    throw new AppError('Email is required', 400);
  }

  const cleanedEmail = email.trim().toLowerCase();

  if (!EMAIL_PATTERN.test(cleanedEmail)) {
    throw new AppError('Email format is invalid', 400);
  }

  if (typeof password !== 'string') {
    throw new AppError('Password is required', 400);
  }

  if (password.length < 8) {
    throw new AppError('Password must contain at least 8 characters', 400);
  }

  return {
    email: cleanedEmail,
    password,
  };
}
