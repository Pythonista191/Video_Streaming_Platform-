import { playbackService } from './playback.service';
import { apiResponseSuccess } from '../../utils/apiResponse';
export const playbackController = {
    async getPlaybackData(req, res) {
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const result = await playbackService.getPlaybackData(id);
        return apiResponseSuccess(res, result);
    }
};
