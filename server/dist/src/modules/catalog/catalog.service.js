import { prisma } from '../../config/db';
export const catalogService = {
    async list() {
        return prisma.video.findMany({
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                title: true,
                description: true,
                status: true
            }
        });
    }
};
