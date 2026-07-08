import { describe, expect, it } from 'vitest';
import { authService } from '../../src/modules/auth/auth.service';
import { AppError } from '../../src/middlewares/errorHandler';
describe('authService', () => {
    it('rejects weak credentials', async () => {
        await expect(authService.login({ email: 'user@example.com', password: '123' })).rejects.toBeInstanceOf(AppError);
    });
});
