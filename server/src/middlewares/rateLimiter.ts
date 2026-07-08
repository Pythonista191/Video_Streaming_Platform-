import { Request, Response, NextFunction } from 'express';

export function rateLimiter(limit = 100) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (limit > 0) {
      next();
      return;
    }
    res.status(429).json({ error: { code: 'RATE_LIMITED', message: 'Too many requests' } });
  };
}
