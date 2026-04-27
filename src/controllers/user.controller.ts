import { Request, Response, NextFunction } from 'express';
import { userService } from '../services/user.service';
import { PaginationOptions } from '../types';

export class UserController {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const pagination: PaginationOptions = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
        sortOrder: (req.query.sortOrder as 'ASC' | 'DESC') || 'DESC',
      };

      const result = await userService.getAll(pagination);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.getById(req.params.id);

      res.json({
        success: true,
        data: { user: user.toJSON() },
      });
    } catch (error) {
      next(error);
    }
  }

  async updateRole(req: Request, res: Response, next: NextFunction) {
    try {
      const { role } = req.body;
      const user = await userService.updateRole(req.params.id, role);

      res.json({
        success: true,
        message: 'Rol actualizado exitosamente',
        data: { user: user.toJSON() },
      });
    } catch (error) {
      next(error);
    }
  }

  async toggleActive(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.toggleActive(req.params.id);

      res.json({
        success: true,
        message: `Usuario ${user.isActive ? 'activado' : 'desactivado'} exitosamente`,
        data: { user: user.toJSON() },
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await userService.delete(req.params.id);

      res.json({
        success: true,
        message: 'Usuario eliminado exitosamente',
      });
    } catch (error) {
      next(error);
    }
  }
}

export const userController = new UserController();
