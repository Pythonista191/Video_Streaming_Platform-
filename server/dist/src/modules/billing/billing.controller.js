import { billingService } from './billing.service';
import { apiResponseSuccess } from '../../utils/apiResponse';
export const billingController = {
    async listPlans(req, res) {
        const plans = await billingService.listPlans();
        return apiResponseSuccess(res, plans);
    }
};
