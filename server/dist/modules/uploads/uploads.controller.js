import { uploadsService } from './uploads.service';
import { apiResponseSuccess } from '../../utils/apiResponse';
export const uploadsController = {
    async initiate(req, res) {
        const result = await uploadsService.initiate(req.body);
        return apiResponseSuccess(res, result);
    }
};
