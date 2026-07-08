import { AppError } from '../../middlewares/errorHandler';
import { prisma } from '../../config/db';

function isStrongPassword(password: string) {
  return password.length >= 6;
}

function createToken(email: string) {
  return `streamcm_${Buffer.from(`${email}:${Date.now()}`).toString('base64')}`;
}

export const authService = {
  async login(payload: { email: string; password: string }) {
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

  async register(payload: { email: string; password: string }) {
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
