import { Request, Response } from 'express';
import { catalogService } from './catalog.service';
import { apiResponseSuccess } from '../../utils/apiResponse';

export const catalogController = {
  async list(req: Request, res: Response) {
    const items = await catalogService.list();
    return apiResponseSuccess(res, items);
  }
};
