import jwt from 'jsonwebtoken';
import { User, UserRole } from '../entities/user.entity';
import { UserRepository } from '../repositories/user.repository';
import { CreateUserDto, LoginDto, JwtPayload } from '../types';
import { envConfig } from '../config/env.config';
import { AppError } from '../utils/app-error';

export class AuthService {
  async register(userData: CreateUserDto): Promise<{ user: User; token: string }> {
    const existingUser = await UserRepository.findByEmail(userData.email);
    
    if (existingUser) {
      throw new AppError('El email ya está registrado', 400);
    }

    const user = UserRepository.create({
      ...userData,
      role: UserRole.CUSTOMER,
    });

    await UserRepository.save(user);

    const token = this.generateToken(user);

    return { user, token };
  }

  async login(loginData: LoginDto): Promise<{ user: User; token: string }> {
    const user = await UserRepository.findByEmailWithPassword(loginData.email);

    if (!user) {
      throw new AppError('Credenciales inválidas', 401);
    }

    const isPasswordValid = await user.comparePassword(loginData.password);

    if (!isPasswordValid) {
      throw new AppError('Credenciales inválidas', 401);
    }

    if (!user.isActive) {
      throw new AppError('Tu cuenta ha sido desactivada', 401);
    }

    const token = this.generateToken(user);

    return { user, token };
  }

  async getProfile(userId: string): Promise<User> {
    const user = await UserRepository.findOne({
      where: { id: userId },
      relations: ['orders'],
    });

    if (!user) {
      throw new AppError('Usuario no encontrado', 404);
    }

    return user;
  }

  async updateProfile(
    userId: string,
    updateData: Partial<User>
  ): Promise<User> {
    const user = await UserRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new AppError('Usuario no encontrado', 404);
    }

    const { password, role, email, ...allowedUpdates } = updateData;

    Object.assign(user, allowedUpdates);
    await UserRepository.save(user);

    return user;
  }

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string
  ): Promise<void> {
    const user = await UserRepository.createQueryBuilder('user')
      .where('user.id = :id', { id: userId })
      .addSelect('user.password')
      .getOne();

    if (!user) {
      throw new AppError('Usuario no encontrado', 404);
    }

    const isPasswordValid = await user.comparePassword(currentPassword);

    if (!isPasswordValid) {
      throw new AppError('Contraseña actual incorrecta', 400);
    }

    user.password = newPassword;
    await UserRepository.save(user);
  }

  private generateToken(user: User): string {
    const payload: JwtPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    return jwt.sign(payload, envConfig.jwt.secret, {
      expiresIn: envConfig.jwt.expiresIn,
    } as jwt.SignOptions);
  }

  verifyToken(token: string): JwtPayload {
    try {
      return jwt.verify(token, envConfig.jwt.secret) as JwtPayload;
    } catch {
      throw new AppError('Token inválido o expirado', 401);
    }
  }
}

export const authService = new AuthService();
