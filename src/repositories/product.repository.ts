import { AppDataSource } from '../config/data-source';
import { Product } from '../entities/product.entity';
import { ProductFilters, PaginationOptions, PaginatedResult } from '../types';

export const ProductRepository = AppDataSource.getRepository(Product).extend({
  async findBySlug(slug: string): Promise<Product | null> {
    return this.findOne({
      where: { slug },
      relations: ['category'],
    });
  },

  async findWithFilters(
    filters: ProductFilters,
    pagination: PaginationOptions
  ): Promise<PaginatedResult<Product>> {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = pagination;

    const query = this.createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .where('product.isActive = :isActive', { isActive: true });

    if (filters.categoryId) {
      query.andWhere('product.categoryId = :categoryId', {
        categoryId: filters.categoryId,
      });
    }

    if (filters.minPrice !== undefined) {
      query.andWhere('product.price >= :minPrice', { minPrice: filters.minPrice });
    }

    if (filters.maxPrice !== undefined) {
      query.andWhere('product.price <= :maxPrice', { maxPrice: filters.maxPrice });
    }

    if (filters.brand) {
      query.andWhere('product.brand = :brand', { brand: filters.brand });
    }

    if (filters.inStock) {
      query.andWhere('product.stock > 0');
    }

    if (filters.isFeatured !== undefined) {
      query.andWhere('product.isFeatured = :isFeatured', {
        isFeatured: filters.isFeatured,
      });
    }

    if (filters.search) {
      query.andWhere(
        '(product.name ILIKE :search OR product.description ILIKE :search)',
        { search: `%${filters.search}%` }
      );
    }

    const total = await query.getCount();
    const totalPages = Math.ceil(total / limit);

    query
      .orderBy(`product.${sortBy}`, sortOrder)
      .skip((page - 1) * limit)
      .take(limit);

    const data = await query.getMany();

    return {
      data,
      total,
      page,
      limit,
      totalPages,
    };
  },

  async findFeatured(limit: number = 8): Promise<Product[]> {
    return this.find({
      where: { isActive: true, isFeatured: true },
      relations: ['category'],
      take: limit,
      order: { createdAt: 'DESC' },
    });
  },

  async updateStock(productId: string, quantity: number): Promise<void> {
    await this.createQueryBuilder()
      .update(Product)
      .set({ stock: () => `stock - ${quantity}` })
      .where('id = :id', { id: productId })
      .execute();
  },
});
