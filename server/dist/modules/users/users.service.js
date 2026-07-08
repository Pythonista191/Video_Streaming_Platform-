export const usersService = {
    async getMe(userId) {
        return { id: userId ?? 'demo-user', email: 'demo@example.com' };
    }
};
