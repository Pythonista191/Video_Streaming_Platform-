import { Request, Response, NextFunction } from 'express';

interface AuthenticatedRequest extends Request {
  user?: { id: string; email: string };
}

const users = new Map<string, { id: string; email: string }>();

export function authGuard(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: { code: 'AUTH_REQUIRED', message: 'Authentication required' } });
  }

  const user = users.get(token);
  if (!user) {
    return res.status(401).json({ error: { code: 'AUTH_INVALID', message: 'Invalid token' } });
  }

  req.user = user;
  next();
}

export function registerAuthUser(user: { id: string; email: string }, token: string) {
  users.set(token, user);
}
