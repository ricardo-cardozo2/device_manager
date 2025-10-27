import { Request, Response, NextFunction } from 'express';

import { HttpError } from '../errors/HttpError';
import { ValidationError } from '../errors/ValidationError';

export function errorMiddleware(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  const isVal = err instanceof ValidationError;
  const isHttp = err instanceof HttpError;

  if (isVal) {
    const e = err as ValidationError;
    return res.status(e.status).json({ error: e.message, details: e.details });
  }
  if (isHttp) {
    const e = err as HttpError;
    return res.status(e.status).json({ error: e.message });
  }

  console.error(err);
  return res.status(500).json({ error: 'Internal server error' });
}
