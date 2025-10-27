import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

import { ValidationError } from '../errors/ValidationError';

export function validationMiddleware(req: Request, _res: Response, next: NextFunction) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    throw new ValidationError('Validation error', result.array());
  }
  next();
}
