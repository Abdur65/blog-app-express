import { authService } from './auth.service.js';

class AuthController {
  constructor(authService) {
    this.authService = authService;
    this.register = this.register.bind(this);
    this.login = this.login.bind(this);
    this.getMe = this.getMe.bind(this);
  }

  async register(req, res, next) {
    try {
      const user = await this.authService.registerUser(req.validated.body);

      return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          user,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const result = await this.authService.loginUser(req.validated.body);

      return res.status(200).json({
        success: true,
        message: 'Log in successful',
        result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getMe(req, res, next) {
    try {
      const user = await this.authService.getCurrentUser(req.auth.userId);

      res.status(200).json({
        success: true,
        message: 'Current user retireved successfully',
        data: {
          user,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

export const authController = new AuthController(authService);
export { AuthController };
