import { Router } from 'express';
import { notificationsController } from './notifications.service';
export const notificationsRoutes = Router();
notificationsRoutes.get('/', async (_req, res) => {
    const result = await notificationsController.list();
    return res.json({ data: result });
});
