import { prisma } from './db';
export async function seedInitialData() {
    const videos = await prisma.video.count();
    if (videos === 0) {
        await prisma.video.createMany({
            data: [
                {
                    title: 'Cinematic Shorts',
                    description: 'A filmic collection for evening viewing.',
                    category: 'Drama'
                },
                {
                    title: 'Studio Notes',
                    description: 'Creator workflow tips and behind-the-scenes updates.',
                    category: 'Education'
                },
                {
                    title: 'Morning Build Log',
                    description: 'A practical guide to planning your daily creative routine.',
                    category: 'Productivity'
                },
                {
                    title: 'Live Session Recap',
                    description: 'Highlights from a recent interactive broadcast with the community.',
                    category: 'Community'
                }
            ]
        });
    }
    const categories = await prisma.category.count();
    if (categories === 0) {
        await prisma.category.createMany({
            data: ['Drama', 'Education', 'Productivity', 'Community'].map((name) => ({ name }))
        });
    }
}
