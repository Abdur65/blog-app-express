import bcrypt from 'bcrypt';
import { AppError } from '../../common/errors/app-error.js';
import { generateAccessToken } from './auth-token.service.js';
import {
  createUser,
  findUserByEmail,
  findUserById,
} from '../user/service/user-db.service.js';
import { SALT_ROUNDS } from '../../constants/constants.js';

class AuthService {
  constructor(userRepository = {}) {
    this.createUser = userRepository.createUser || createUser;
    this.findUserByEmail = userRepository.findUserByEmail || findUserByEmail;
    this.findUserById = userRepository.findUserById || findUserById;
    this.bcrypt = bcrypt;
    this.generateAccessToken = generateAccessToken;
  }

  async registerUser({ name, email, password }) {
    const cleanedEmail = email.trim().toLowerCase();
    const cleanedName = name.trim();

    const userExists = await this.findUserByEmail(cleanedEmail);

    if (userExists) {
      throw new AppError('Email is already registered', 409);
    }

    const passwordHash = await this.bcrypt.hash(password, SALT_ROUNDS);

    const userId = await this.createUser({
      name: cleanedName,
      email: cleanedEmail,
      passwordHash,
    });

    return {
      id: userId,
      name: cleanedName,
      email: cleanedEmail,
    };
  }

  async loginUser({ email, password }) {
    const cleanedEmail = email.trim().toLowerCase();

    const user = await this.findUserByEmail(cleanedEmail);

    if (!user) {
      throw new AppError('Invalid email or password', 401);
    }

    const passwordMatches = await this.bcrypt.compare(
      password,
      user.passwordHash,
    );

    if (!passwordMatches) {
      throw new AppError('Invalid email or password', 401);
    }

    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
    };

    const accessToken = this.generateAccessToken(safeUser);

    return {
      user: safeUser,
      accessToken,
    };
  }

  async getCurrentUser(userId) {
    const user = await this.findUserById(userId);

    if (!user) {
      throw new AppError('Authenticated user no longer exists', 401);
    }

    return user;
  }
}

export const authService = new AuthService();
export { AuthService };
