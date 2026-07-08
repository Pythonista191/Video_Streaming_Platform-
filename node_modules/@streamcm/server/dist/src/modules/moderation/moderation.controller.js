import { moderationService } from './moderation.service';
import { apiResponseSuccess } from '../../utils/apiResponse';
export const moderationController = {
    async listQueue(req, res) {
        const items = await moderationService.listQueue();
        return apiResponseSuccess(res, items);
    }
};
