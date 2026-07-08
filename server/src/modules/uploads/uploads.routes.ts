import { Router } from 'express';
import { uploadsController } from './uploads.controller';

export const uploadsRoutes = Router();
uploadsRoutes.post('/initiate', uploadsController.initiate);
