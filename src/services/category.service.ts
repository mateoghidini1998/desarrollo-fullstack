import { Category } from '../entities/category.entity';
import { CategoryRepository } from '../repositories/category.repository';
import { CreateCategoryDto, UpdateCategoryDto } from '../types';
import { AppError } from '../utils/app-error';
import { slugify } from '../utils/helpers';

export class CategoryService {
  async getAll(includeInactive: boolean = false): Promise<Category[]> {
    if (includeInactive) {
      return CategoryRepository.find({ order: { name: 'ASC' } });
    }
    return CategoryRepository.findActiveCategories();
  }

  async getById(id: string): Promise<Category> {
    const category = await CategoryRepository.findOne({ where: { id } });

    if (!category) {
      throw new AppError('Categoría no encontrada', 404);
    }

    return category;
  }

  async getBySlug(slug: string): Promise<Category> {
    const category = await CategoryRepository.findBySlug(slug);

    if (!category) {
      throw new AppError('Categoría no encontrada', 404);
    }

    return category;
  }

  async create(categoryData: CreateCategoryDto): Promise<Category> {
    const slug = slugify(categoryData.name);

    const existingCategory = await CategoryRepository.findBySlug(slug);
    if (existingCategory) {
      throw new AppError('Ya existe una categoría con ese nombre', 400);
    }

    const category = CategoryRepository.create({
      ...categoryData,
      slug,
    });

    return CategoryRepository.save(category);
  }

  async update(id: string, updateData: UpdateCategoryDto): Promise<Category> {
    const category = await this.getById(id);

    if (updateData.name) {
      const newSlug = slugify(updateData.name);
      const existingCategory = await CategoryRepository.findBySlug(newSlug);
      
      if (existingCategory && existingCategory.id !== id) {
        throw new AppError('Ya existe una categoría con ese nombre', 400);
      }
      
      category.slug = newSlug;
    }

    Object.assign(category, updateData);
    return CategoryRepository.save(category);
  }

  async delete(id: string): Promise<void> {
    const category = await CategoryRepository.findWithProducts(id);

    if (!category) {
      throw new AppError('Categoría no encontrada', 404);
    }

    if (category.products && category.products.length > 0) {
      throw new AppError(
        'No se puede eliminar una categoría con productos asociados',
        400
      );
    }

    await CategoryRepository.remove(category);
  }

  async toggleActive(id: string): Promise<Category> {
    const category = await this.getById(id);
    category.isActive = !category.isActive;
    return CategoryRepository.save(category);
  }
}

export const categoryService = new CategoryService();
