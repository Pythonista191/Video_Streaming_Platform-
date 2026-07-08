export const analyticsService = {
    async track(payload) {
        return { accepted: true, event: payload.event };
    }
};
