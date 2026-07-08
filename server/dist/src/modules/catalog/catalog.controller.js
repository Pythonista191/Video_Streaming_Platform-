import { catalogService } from './catalog.service';
import { apiResponseSuccess } from '../../utils/apiResponse';
export const catalogController = {
    async list(req, res) {
        const items = await catalogService.list();
        return apiResponseSuccess(res, items);
    }
};
