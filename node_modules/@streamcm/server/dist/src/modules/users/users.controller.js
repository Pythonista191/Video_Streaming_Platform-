import { usersService } from './users.service';
import { apiResponseSuccess } from '../../utils/apiResponse';
export const usersController = {
    async getMe(req, res) {
        const user = await usersService.getMe(req.user);
        return apiResponseSuccess(res, user);
    }
};
