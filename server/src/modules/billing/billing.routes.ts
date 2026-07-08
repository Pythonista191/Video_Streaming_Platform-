import { Router } from 'express';
import { billingController } from './billing.controller';

export const billingRoutes = Router();
billingRoutes.get('/plans', billingController.listPlans);
