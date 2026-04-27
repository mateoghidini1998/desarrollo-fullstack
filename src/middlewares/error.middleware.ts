import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/app-error';
import { envConfig } from '../config/env.config';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(envConfig.nodeEnv === 'development' && { stack: err.stack }),
    });
  }

  console.error('Error:', err);

  if (err.name === 'QueryFailedError') {
    return res.status(400).json({
      success: false,
      message: 'Error en la operación de base de datos',
      ...(envConfig.nodeEnv === 'development' && { 
        detail: err.message,
        stack: err.stack 
      }),
    });
  }

  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Token inválido',
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Token expirado',
    });
  }

  return res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
    ...(envConfig.nodeEnv === 'development' && { 
      detail: err.message,
      stack: err.stack 
    }),
  });
};

export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Ruta ${req.originalUrl} no encontrada`,
  });
};
