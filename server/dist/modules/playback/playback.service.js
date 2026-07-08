export const playbackService = {
    async getPlaybackData(videoId) {
        return { id: videoId, streamUrl: `/streams/${videoId}.m3u8`, quality: ['240p', '480p'] };
    }
};
