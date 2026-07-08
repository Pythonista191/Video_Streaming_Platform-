export const catalogService = {
    async list() {
        return [
            { id: '1', title: 'Cinematic Shorts', description: 'A filmic collection for evening viewing.', category: 'Drama' },
            { id: '2', title: 'Studio Notes', description: 'Creator workflow tips and behind-the-scenes updates.', category: 'Education' }
        ];
    }
};
