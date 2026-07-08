import { Router } from 'express';
import { moderationController } from './moderation.controller';

export const moderationRoutes = Router();
moderationRoutes.get('/queue', moderationController.listQueue);
