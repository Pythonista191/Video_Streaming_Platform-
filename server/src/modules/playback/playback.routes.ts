import { Router } from 'express';
import { playbackController } from './playback.controller';

export const playbackRoutes = Router();
playbackRoutes.get('/:id', playbackController.getPlaybackData);
