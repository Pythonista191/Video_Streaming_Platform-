import { AppError } from '../../middlewares/errorHandler';
import { prisma } from '../../config/db';
function isStrongPassword(password) {
    return password.length >= 6;
}
function createToken(email) {
    return `streamcm_${Buffer.from(`${email}:${Date.now()}`).toString('base64')}`;
}
export const authService = {
    async login(payload) {
        if (!payload.email || !payload.password) {
            throw new AppError('AUTH_INVALID', 'Credentials required', 400);
        }
        if (!isStrongPassword(payload.password)) {
            throw new AppError('AUTH_INVALID', 'Password must be at least 6 characters', 400);
        }
        const normalizedEmail = payload.email.toLowerCase();
        const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
        if (!user || user.password !== payload.password) {
            throw new AppError('AUTH_INVALID', 'Invalid credentials', 401);
        }
        return { id: user.id, email: user.email, token: createToken(user.email) };
    },
    async register(payload) {
        if (!payload.email || !payload.password) {
            throw new AppError('REGISTER_INVALID', 'Email and password required', 400);
        }
        if (!isStrongPassword(payload.password)) {
            throw new AppError('REGISTER_INVALID', 'Password must be at least 6 characters', 400);
        }
        const normalizedEmail = payload.email.toLowerCase();
        const existingUser = await prisma.user.findUnique({ where: { email: normalizedEmail } });
        if (existingUser) {
            throw new AppError('REGISTER_INVALID', 'User already exists', 409);
        }
        const user = await prisma.user.create({
            data: {
                email: normalizedEmail,
                password: payload.password
            }
        });
        return { id: user.id, email: user.email, token: createToken(user.email) };
    }
};
