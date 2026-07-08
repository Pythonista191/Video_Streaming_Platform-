import { beforeEach, describe, expect, it, vi } from 'vitest';
describe('authService', () => {
    beforeEach(() => {
        vi.resetModules();
    });
    it('registers a user and returns a token', async () => {
        const { authService } = await import('./auth.service');
        const result = await authService.register({ email: 'demo@example.com', password: 'secret123' });
        expect(result.email).toBe('demo@example.com');
        expect(result.token).toMatch(/^streamcm_/);
    });
    it('logs in an existing user and rejects invalid credentials', async () => {
        const { authService } = await import('./auth.service');
        await authService.register({ email: 'demo2@example.com', password: 'secret123' });
        const loggedIn = await authService.login({ email: 'demo2@example.com', password: 'secret123' });
        expect(loggedIn.email).toBe('demo2@example.com');
        await expect(authService.login({ email: 'demo2@example.com', password: 'wrong-password' })).rejects.toMatchObject({ status: 401 });
    });
});
