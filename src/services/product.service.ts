import { Product } from '../entities/product.entity';
import { ProductRepository } from '../repositories/product.repository';
import { CategoryRepository } from '../repositories/category.repository';
import {
  CreateProductDto,
  UpdateProductDto,
  ProductFilters,
  PaginationOptions,
  PaginatedResult,
} from '../types';
import { AppError } from '../utils/app-error';
import { slugify } from '../utils/helpers';

export class ProductService {
  async getAll(
    filters: ProductFilters,
    pagination: PaginationOptions
  ): Promise<PaginatedResult<Product>> {
    return ProductRepository.findWithFilters(filters, pagination);
  }

  async getById(id: string): Promise<Product> {
    const product = await ProductRepository.findOne({
      where: { id },
      relations: ['category'],
    });

    if (!product) {
      throw new AppError('Producto no encontrado', 404);
    }

    return product;
  }

  async getBySlug(slug: string): Promise<Product> {
    const product = await ProductRepository.findBySlug(slug);

    if (!product) {
      throw new AppError('Producto no encontrado', 404);
    }

    return product;
  }

  async getFeatured(limit?: number): Promise<Product[]> {
    return ProductRepository.findFeatured(limit);
  }

  async create(productData: CreateProductDto): Promise<Product> {
    const category = await CategoryRepository.findOne({
      where: { id: productData.categoryId },
    });

    if (!category) {
      throw new AppError('Categoría no encontrada', 404);
    }

    const slug = slugify(productData.name);
    const existingProduct = await ProductRepository.findBySlug(slug);

    if (existingProduct) {
      throw new AppError('Ya existe un producto con ese nombre', 400);
    }

    const product = ProductRepository.create({
      ...productData,
      slug,
    });

    return ProductRepository.save(product);
  }

  async update(id: string, updateData: UpdateProductDto): Promise<Product> {
    const product = await this.getById(id);

    if (updateData.categoryId) {
      const category = await CategoryRepository.findOne({
        where: { id: updateData.categoryId },
      });

      if (!category) {
        throw new AppError('Categoría no encontrada', 404);
      }
    }

    if (updateData.name) {
      const newSlug = slugify(updateData.name);
      const existingProduct = await ProductRepository.findBySlug(newSlug);

      if (existingProduct && existingProduct.id !== id) {
        throw new AppError('Ya existe un producto con ese nombre', 400);
      }

      product.slug = newSlug;
    }

    Object.assign(product, updateData);
    return ProductRepository.save(product);
  }

  async delete(id: string): Promise<void> {
    const product = await this.getById(id);
    await ProductRepository.remove(product);
  }

  async updateStock(id: string, quantity: number): Promise<Product> {
    const product = await this.getById(id);

    if (product.stock + quantity < 0) {
      throw new AppError('Stock insuficiente', 400);
    }

    product.stock += quantity;
    return ProductRepository.save(product);
  }

  async toggleActive(id: string): Promise<Product> {
    const product = await this.getById(id);
    product.isActive = !product.isActive;
    return ProductRepository.save(product);
  }

  async toggleFeatured(id: string): Promise<Product> {
    const product = await this.getById(id);
    product.isFeatured = !product.isFeatured;
    return ProductRepository.save(product);
  }
}

export const productService = new ProductService();
