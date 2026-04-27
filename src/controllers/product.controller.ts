import { Request, Response, NextFunction } from 'express';
import { productService } from '../services/product.service';
import { ProductFilters, PaginationOptions } from '../types';

export class ProductController {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const filters: ProductFilters = {
        categoryId: req.query.categoryId as string,
        minPrice: req.query.minPrice ? parseFloat(req.query.minPrice as string) : undefined,
        maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : undefined,
        brand: req.query.brand as string,
        inStock: req.query.inStock === 'true',
        isFeatured: req.query.isFeatured === 'true' ? true : undefined,
        search: req.query.search as string,
      };

      const pagination: PaginationOptions = {
        page: parseInt(req.query.page as string) || 1,
        limit: parseInt(req.query.limit as string) || 10,
        sortBy: (req.query.sortBy as string) || 'createdAt',
        sortOrder: (req.query.sortOrder as 'ASC' | 'DESC') || 'DESC',
      };

      const result = await productService.getAll(filters, pagination);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const product = await productService.getById(req.params.id);

      res.json({
        success: true,
        data: { product },
      });
    } catch (error) {
      next(error);
    }
  }

  async getBySlug(req: Request, res: Response, next: NextFunction) {
    try {
      const product = await productService.getBySlug(req.params.slug);

      res.json({
        success: true,
        data: { product },
      });
    } catch (error) {
      next(error);
    }
  }

  async getFeatured(req: Request, res: Response, next: NextFunction) {
    try {
      const limit = parseInt(req.query.limit as string) || 8;
      const products = await productService.getFeatured(limit);

      res.json({
        success: true,
        data: { products },
      });
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const product = await productService.create(req.body);

      res.status(201).json({
        success: true,
        message: 'Producto creado exitosamente',
        data: { product },
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const product = await productService.update(req.params.id, req.body);

      res.json({
        success: true,
        message: 'Producto actualizado exitosamente',
        data: { product },
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await productService.delete(req.params.id);

      res.json({
        success: true,
        message: 'Producto eliminado exitosamente',
      });
    } catch (error) {
      next(error);
    }
  }

  async updateStock(req: Request, res: Response, next: NextFunction) {
    try {
      const { quantity } = req.body;
      const product = await productService.updateStock(req.params.id, quantity);

      res.json({
        success: true,
        message: 'Stock actualizado exitosamente',
        data: { product },
      });
    } catch (error) {
      next(error);
    }
  }

  async toggleActive(req: Request, res: Response, next: NextFunction) {
    try {
      const product = await productService.toggleActive(req.params.id);

      res.json({
        success: true,
        message: `Producto ${product.isActive ? 'activado' : 'desactivado'} exitosamente`,
        data: { product },
      });
    } catch (error) {
      next(error);
    }
  }

  async toggleFeatured(req: Request, res: Response, next: NextFunction) {
    try {
      const product = await productService.toggleFeatured(req.params.id);

      res.json({
        success: true,
        message: `Producto ${product.isFeatured ? 'marcado como' : 'removido de'} destacado`,
        data: { product },
      });
    } catch (error) {
      next(error);
    }
  }
}

export const productController = new ProductController();
