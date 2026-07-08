import { Request, Response } from 'express';
import { usersService } from './users.service';
import { apiResponseSuccess } from '../../utils/apiResponse';

interface AuthenticatedRequest extends Request {
  user?: { id: string; email: string };
}

export const usersController = {
  async getMe(req: AuthenticatedRequest, res: Response) {
    const user = await usersService.getMe(req.user);
    return apiResponseSuccess(res, user);
  }
};