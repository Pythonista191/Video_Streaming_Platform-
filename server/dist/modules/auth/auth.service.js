import { AppError } from '../../middlewares/errorHandler';
function isStrongPassword(password) {
    return password.length >= 6;
}
export const authService = {
    async login(payload) {
        if (!payload.email || !payload.password) {
            throw new AppError('AUTH_INVALID', 'Credentials required', 400);
        }
        if (!isStrongPassword(payload.password)) {
            throw new AppError('AUTH_INVALID', 'Password must be at least 6 characters', 400);
        }
        return { id: 'demo-user', email: payload.email, token: 'demo-token' };
    },
    async register(payload) {
        if (!payload.email || !payload.password) {
            throw new AppError('REGISTER_INVALID', 'Email and password required', 400);
        }
        if (!isStrongPassword(payload.password)) {
            throw new AppError('REGISTER_INVALID', 'Password must be at least 6 characters', 400);
        }
        return { id: 'demo-user', email: payload.email, token: 'demo-token' };
    }
};
