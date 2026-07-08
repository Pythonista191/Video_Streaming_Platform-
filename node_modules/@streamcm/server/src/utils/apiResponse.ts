import { Response } from 'express';

export function apiResponseSuccess(res: Response, data: unknown, meta?: Record<string, unknown>) {
  return res.status(200).json({ data, meta: meta ?? {} });
}

export function apiResponseError(res: Response, code: string, message: string, status = 500) {
  return res.status(status).json({ error: { code, message } });
}
