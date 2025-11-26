import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import AuthService from '../services/auth.service';
import logger from '../utils/logger';

class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
      const { email, password } = req.body;
      const user = await AuthService.register({ email, password });
      return res.status(201).json({ data: { id: user.id, email: user.email } });
    } catch (err) {
      logger.error('Register error: %o', err);
      next(err);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
      const { email, password } = req.body;
      const tokens = await AuthService.login({ email, password });
      return res.json({ data: tokens });
    } catch (err) {
      logger.error('Login error: %o', err);
      next(err);
    }
  }

  static async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;
      const tokens = await AuthService.refresh({ refreshToken });
      return res.json({ data: tokens });
    } catch (err) {
      logger.error('Refresh error: %o', err);
      next(err);
    }
  }

  static async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;
      await AuthService.logout({ refreshToken });
      return res.json({ data: 'Logged out' });
    } catch (err) {
      logger.error('Logout error: %o', err);
      next(err);
    }
  }
}

export default AuthController;
