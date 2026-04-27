import { AppDataSource } from '../config/data-source';
import { Category } from '../entities/category.entity';

export const CategoryRepository = AppDataSource.getRepository(Category).extend({
  async findBySlug(slug: string): Promise<Category | null> {
    return this.findOne({
      where: { slug },
    });
  },

  async findActiveCategories(): Promise<Category[]> {
    return this.find({
      where: { isActive: true },
      order: { name: 'ASC' },
    });
  },

  async findWithProducts(id: string): Promise<Category | null> {
    return this.findOne({
      where: { id },
      relations: ['products'],
    });
  },
});
