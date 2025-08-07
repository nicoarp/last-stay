import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error:', err);

  // Default error
  let status = 500;
  let message = 'Internal server error';

  // Handle specific error types
  if (err.message.includes('Invalid token')) {
    status = 401;
    message = 'Authentication failed';
  } else if (err.message.includes('not found')) {
    status = 404;
    message = err.message;
  } else if (err.message.includes('Invalid') || err.message.includes('must be')) {
    status = 400;
    message = err.message;
  }

  res.status(status).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};