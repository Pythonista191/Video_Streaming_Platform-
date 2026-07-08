import { prisma } from '../../config/db';
export const usersService = {
    async getMe(user) {
        if (!user?.id) {
            return {
                id: 'demo-user',
                email: 'demo@example.com',
                role: 'creator'
            };
        }
        const persistedUser = await prisma.user.findUnique({
            where: { id: user.id },
            select: {
                id: true,
                email: true
            }
        });
        return {
            id: persistedUser?.id ?? user.id,
            email: persistedUser?.email ?? user.email,
            role: 'creator'
        };
    }
};
