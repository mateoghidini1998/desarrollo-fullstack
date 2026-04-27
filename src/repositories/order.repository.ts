import { AppDataSource } from '../config/data-source';
import { Order, OrderStatus } from '../entities/order.entity';
import { PaginationOptions, PaginatedResult } from '../types';

export const OrderRepository = AppDataSource.getRepository(Order).extend({
  async findByOrderNumber(orderNumber: string): Promise<Order | null> {
    return this.findOne({
      where: { orderNumber },
      relations: ['user', 'items', 'items.product'],
    });
  },

  async findByUser(
    userId: string,
    pagination: PaginationOptions
  ): Promise<PaginatedResult<Order>> {
    const { page = 1, limit = 10, sortOrder = 'DESC' } = pagination;

    const [data, total] = await this.findAndCount({
      where: { userId },
      relations: ['items', 'items.product'],
      order: { createdAt: sortOrder },
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  },

  async findAllPaginated(
    pagination: PaginationOptions,
    status?: OrderStatus
  ): Promise<PaginatedResult<Order>> {
    const { page = 1, limit = 10, sortOrder = 'DESC' } = pagination;

    const whereClause = status ? { status } : {};

    const [data, total] = await this.findAndCount({
      where: whereClause,
      relations: ['user', 'items'],
      order: { createdAt: sortOrder },
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  },

  generateOrderNumber(): string {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `ORD-${timestamp}-${random}`;
  },
});
