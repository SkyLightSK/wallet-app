import type { ErrorRequestHandler, RequestHandler } from 'express';
import type { ApiError } from '@wallet/shared';
import { ZodError } from 'zod';
import { HttpError } from '../errors.js';

export const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json({ error: 'Not found' } satisfies ApiError);
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    const details = err.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
    res.status(400).json({ error: 'Invalid request', details } satisfies ApiError);
    return;
  }

  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message } satisfies ApiError);
    return;
  }

  console.error(err);
  res.status(500).json({ error: 'Internal server error' } satisfies ApiError);
};
