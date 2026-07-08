import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { errorHandler } from './middlewares/errorHandler';
import { authRoutes } from './modules/auth/auth.routes';
import { catalogRoutes } from './modules/catalog/catalog.routes';
import { uploadsRoutes } from './modules/uploads/uploads.routes';
import { playbackRoutes } from './modules/playback/playback.routes';
import { billingRoutes } from './modules/billing/billing.routes';
import { moderationRoutes } from './modules/moderation/moderation.routes';
import { analyticsRoutes } from './modules/analytics/analytics.routes';
import { notificationsRoutes } from './modules/notifications/notifications.routes';
import { usersRoutes } from './modules/users/users.routes';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());

  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/users', usersRoutes);
  app.use('/api/v1/catalog', catalogRoutes);
  app.use('/api/v1/uploads', uploadsRoutes);
  app.use('/api/v1/playback', playbackRoutes);
  app.use('/api/v1/billing', billingRoutes);
  app.use('/api/v1/notifications', notificationsRoutes);
  app.use('/api/v1/moderation', moderationRoutes);
  app.use('/api/v1/analytics', analyticsRoutes);

  app.use(errorHandler);

  return app;
}
