import { Router } from 'express';
import { catalogController } from './catalog.controller';

export const catalogRoutes = Router();
catalogRoutes.get('/', catalogController.list);
