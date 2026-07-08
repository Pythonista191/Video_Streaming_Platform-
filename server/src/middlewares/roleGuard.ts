import { NextFunction, Request, Response } from 'express';

export function roleGuard(allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    next();
  };
}
