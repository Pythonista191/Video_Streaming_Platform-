export const analyticsService = {
  async track(payload: { event: string }) {
    return { accepted: true, event: payload.event };
  }
};
