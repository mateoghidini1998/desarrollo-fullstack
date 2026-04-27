import { Response, NextFunction } from 'express';
import { authService } from '../services/auth.service';
import { UserRepository } from '../repositories/user.repository';
import { AuthenticatedRequest } from '../types';
import { AppError } from '../utils/app-error';
import { UserRole } from '../entities/user.entity';

export const authenticate = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Token de autenticación no proporcionado', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = authService.verifyToken(token);

    const user = await UserRepository.findOne({
      where: { id: decoded.userId },
    });

    if (!user) {
      throw new AppError('Usuario no encontrado', 401);
    }

    if (!user.isActive) {
      throw new AppError('Tu cuenta ha sido desactivada', 401);
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

export const authorize = (...roles: UserRole[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError('No autenticado', 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new AppError('No tienes permisos para realizar esta acción', 403)
      );
    }

    next();
  };
};

export const isAdmin = authorize(UserRole.ADMIN);
