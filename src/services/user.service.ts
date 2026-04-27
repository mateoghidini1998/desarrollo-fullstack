import { User, UserRole } from '../entities/user.entity';
import { UserRepository } from '../repositories/user.repository';
import { PaginationOptions, PaginatedResult } from '../types';
import { AppError } from '../utils/app-error';

export class UserService {
  async getAll(pagination: PaginationOptions): Promise<PaginatedResult<User>> {
    const { page = 1, limit = 10, sortOrder = 'DESC' } = pagination;

    const [data, total] = await UserRepository.findAndCount({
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
  }

  async getById(id: string): Promise<User> {
    const user = await UserRepository.findOne({
      where: { id },
      relations: ['orders'],
    });

    if (!user) {
      throw new AppError('Usuario no encontrado', 404);
    }

    return user;
  }

  async updateRole(id: string, role: UserRole): Promise<User> {
    const user = await this.getById(id);

    if (!Object.values(UserRole).includes(role)) {
      throw new AppError('Rol inválido', 400);
    }

    user.role = role;
    return UserRepository.save(user);
  }

  async toggleActive(id: string): Promise<User> {
    const user = await this.getById(id);
    user.isActive = !user.isActive;
    return UserRepository.save(user);
  }

  async delete(id: string): Promise<void> {
    const user = await this.getById(id);
    await UserRepository.remove(user);
  }
}

export const userService = new UserService();
