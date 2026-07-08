import { Request, Response } from 'express';
import { moderationService } from './moderation.service';
import { apiResponseSuccess } from '../../utils/apiResponse';

export const moderationController = {
  async listQueue(req: Request, res: Response) {
    const items = await moderationService.listQueue();
    return apiResponseSuccess(res, items);
  }
};
