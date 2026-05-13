import type { NextFunction, Request, Response } from 'express';
import { AppError } from '@common/errors/app-error.js';
import type { ErrorResponse } from '@common/errors/error-response.js';
import { logger } from '@common/logger/logger.js';

export const errorMiddleware = (
  error: unknown,
  req: Request,
  res: Response<ErrorResponse>,
  next: NextFunction
): void => {
  void next;
  const err = error instanceof AppError ? error : new AppError('Internal server error');

  logger.error(
    {
      err,
      requestId: req.id,
      path: req.path,
      method: req.method
    },
    'Unhandled application error'
  );

  res.status(err.statusCode).json({
    error: {
      code: err.code,
      message: err.message,
      details: err.details
    }
  });
};
