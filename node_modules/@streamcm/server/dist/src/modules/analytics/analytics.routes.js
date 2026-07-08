import { Router } from 'express';
import { analyticsService } from './analytics.service';
export const analyticsRoutes = Router();
analyticsRoutes.post('/events', async (req, res) => {
    const result = await analyticsService.track(req.body);
    return res.json({ data: result });
});
