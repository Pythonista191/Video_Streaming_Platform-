import { Request, Response } from 'express';
import { authService } from './auth.service';
import { apiResponseSuccess, apiResponseError } from '../../utils/apiResponse';

export const authController = {
  async login(req: Request, res: Response) {
    try {
      const user = await authService.login(req.body);
      return apiResponseSuccess(res, user);
    } catch (error) {
      return apiResponseError(res, 'AUTH_FAILED', 'Unable to authenticate', 401);
    }
  },

  async register(req: Request, res: Response) {
    try {
      const user = await authService.register(req.body);
      return apiResponseSuccess(res, user, { created: true });
    } catch (error) {
      return apiResponseError(res, 'REGISTER_FAILED', 'Unable to register', 400);
    }
  }
};
