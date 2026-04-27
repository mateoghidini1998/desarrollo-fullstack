import { Order, OrderStatus, PaymentStatus } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { OrderRepository } from '../repositories/order.repository';
import { ProductRepository } from '../repositories/product.repository';
import { AppDataSource } from '../config/data-source';
import {
  CreateOrderDto,
  UpdateOrderStatusDto,
  PaginationOptions,
  PaginatedResult,
} from '../types';
import { AppError } from '../utils/app-error';

export class OrderService {
  async create(userId: string, orderData: CreateOrderDto): Promise<Order> {
    const queryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const orderItems: OrderItem[] = [];
      let subtotal = 0;

      for (const item of orderData.items) {
        const product = await ProductRepository.findOne({
          where: { id: item.productId },
        });

        if (!product) {
          throw new AppError(`Producto ${item.productId} no encontrado`, 404);
        }

        if (!product.isActive) {
          throw new AppError(`Producto ${product.name} no está disponible`, 400);
        }

        if (product.stock < item.quantity) {
          throw new AppError(
            `Stock insuficiente para ${product.name}. Disponible: ${product.stock}`,
            400
          );
        }

        const unitPrice = product.salePrice || product.price;
        const totalPrice = unitPrice * item.quantity;

        const orderItem = new OrderItem();
        orderItem.productId = product.id;
        orderItem.productName = product.name;
        orderItem.unitPrice = unitPrice;
        orderItem.quantity = item.quantity;
        orderItem.totalPrice = totalPrice;

        orderItems.push(orderItem);
        subtotal += totalPrice;

        product.stock -= item.quantity;
        await queryRunner.manager.save(product);
      }

      const tax = subtotal * 0.21;
      const shippingCost = subtotal > 100 ? 0 : 9.99;
      const total = subtotal + tax + shippingCost;

      const order = new Order();
      order.orderNumber = OrderRepository.generateOrderNumber();
      order.userId = userId;
      order.items = orderItems;
      order.subtotal = subtotal;
      order.tax = tax;
      order.shippingCost = shippingCost;
      order.total = total;
      order.shippingAddress = orderData.shippingAddress;
      order.shippingCity = orderData.shippingCity;
      order.shippingPostalCode = orderData.shippingPostalCode;
      order.shippingCountry = orderData.shippingCountry;
      order.notes = orderData.notes ?? null;
      order.status = OrderStatus.PENDING;
      order.paymentStatus = PaymentStatus.PENDING;

      const savedOrder = await queryRunner.manager.save(order);

      await queryRunner.commitTransaction();

      return savedOrder;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async getById(id: string, userId?: string): Promise<Order> {
    const whereClause: any = { id };

    if (userId) {
      whereClause.userId = userId;
    }

    const order = await OrderRepository.findOne({
      where: whereClause,
      relations: ['user', 'items', 'items.product'],
    });

    if (!order) {
      throw new AppError('Pedido no encontrado', 404);
    }

    return order;
  }

  async getByOrderNumber(orderNumber: string): Promise<Order> {
    const order = await OrderRepository.findByOrderNumber(orderNumber);

    if (!order) {
      throw new AppError('Pedido no encontrado', 404);
    }

    return order;
  }

  async getUserOrders(
    userId: string,
    pagination: PaginationOptions
  ): Promise<PaginatedResult<Order>> {
    return OrderRepository.findByUser(userId, pagination);
  }

  async getAllOrders(
    pagination: PaginationOptions,
    status?: OrderStatus
  ): Promise<PaginatedResult<Order>> {
    return OrderRepository.findAllPaginated(pagination, status);
  }

  async updateStatus(
    id: string,
    updateData: UpdateOrderStatusDto
  ): Promise<Order> {
    const order = await this.getById(id);

    if (updateData.status) {
      if (!Object.values(OrderStatus).includes(updateData.status as OrderStatus)) {
        throw new AppError('Estado de pedido inválido', 400);
      }
      order.status = updateData.status as OrderStatus;
    }

    if (updateData.paymentStatus) {
      if (
        !Object.values(PaymentStatus).includes(updateData.paymentStatus as PaymentStatus)
      ) {
        throw new AppError('Estado de pago inválido', 400);
      }
      order.paymentStatus = updateData.paymentStatus as PaymentStatus;
    }

    return OrderRepository.save(order);
  }

  async cancelOrder(id: string, userId?: string): Promise<Order> {
    const order = await this.getById(id, userId);

    if (order.status !== OrderStatus.PENDING) {
      throw new AppError(
        'Solo se pueden cancelar pedidos en estado pendiente',
        400
      );
    }

    const queryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      for (const item of order.items) {
        if (item.productId) {
          const product = await ProductRepository.findOne({
            where: { id: item.productId },
          });
          if (product) {
            product.stock += item.quantity;
            await queryRunner.manager.save(product);
          }
        }
      }

      order.status = OrderStatus.CANCELLED;
      const savedOrder = await queryRunner.manager.save(order);

      await queryRunner.commitTransaction();

      return savedOrder;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}

export const orderService = new OrderService();
