import { Request, Response } from 'express';
import { billingService } from './billing.service';
import { apiResponseSuccess } from '../../utils/apiResponse';

export const billingController = {
  async listPlans(req: Request, res: Response) {
    const plans = await billingService.listPlans();
    return apiResponseSuccess(res, plans);
  }
};
