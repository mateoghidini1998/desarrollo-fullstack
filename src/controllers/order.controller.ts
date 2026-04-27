import { Request, Response, NextFunction } from 'express';
import { orderService } from '../services/order.service';
import { AuthenticatedRequest, PaginationOptions } from '../types';
import { OrderStatus } from '../entities/order.entity';

export class OrderController {
  async create(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const order = await orderService.create(req.user!.id, req.body);

      res.status(201).json({
        success: true,
        message: 'Pedido creado exitosamente',
        data: { order },
      });
    } catch (error) {
      next(error);
    }
  }

  async getMyOrders(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const pagination: PaginationOptions = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
        sortOrder: (req.query.sortOrder as 'ASC' | 'DESC') || 'DESC',
      };

      const result = await orderService.getUserOrders(req.user!.id, pagination);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const order = await orderService.getById(req.params.id, req.user!.id);

      res.json({
        success: true,
        data: { order },
      });
    } catch (error) {
      next(error);
    }
  }

  async getByOrderNumber(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await orderService.getByOrderNumber(req.params.orderNumber);

      res.json({
        success: true,
        data: { order },
      });
    } catch (error) {
      next(error);
    }
  }

  async cancelOrder(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const order = await orderService.cancelOrder(req.params.id, req.user!.id);

      res.json({
        success: true,
        message: 'Pedido cancelado exitosamente',
        data: { order },
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const pagination: PaginationOptions = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
        sortOrder: (req.query.sortOrder as 'ASC' | 'DESC') || 'DESC',
      };

      const status = req.query.status as OrderStatus | undefined;

      const result = await orderService.getAllOrders(pagination, status);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getOrderById(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await orderService.getById(req.params.id);

      res.json({
        success: true,
        data: { order },
      });
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await orderService.updateStatus(req.params.id, req.body);

      res.json({
        success: true,
        message: 'Estado del pedido actualizado exitosamente',
        data: { order },
      });
    } catch (error) {
      next(error);
    }
  }

  async adminCancelOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await orderService.cancelOrder(req.params.id);

      res.json({
        success: true,
        message: 'Pedido cancelado exitosamente',
        data: { order },
      });
    } catch (error) {
      next(error);
    }
  }
}

export const orderController = new OrderController();
