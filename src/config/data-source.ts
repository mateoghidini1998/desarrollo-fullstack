import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { envConfig } from './env.config';

import { User } from '../entities/user.entity';
import { Category } from '../entities/category.entity';
import { Product } from '../entities/product.entity';
import { Order } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: envConfig.database.host,
  port: envConfig.database.port,
  username: envConfig.database.username,
  password: envConfig.database.password,
  database: envConfig.database.name,
  synchronize: envConfig.nodeEnv === 'development',
  logging: envConfig.nodeEnv === 'development',
  entities: [User, Category, Product, Order, OrderItem],
  migrations: ['src/migrations/*.ts'],
  subscribers: [],
});
