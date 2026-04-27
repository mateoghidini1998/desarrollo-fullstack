import { Router } from 'express';
import { productController } from '../controllers/product.controller';
import { authenticate, isAdmin } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validation.middleware';
import {
  createProductValidator,
  updateProductValidator,
  productIdValidator,
  productSlugValidator,
  updateStockValidator,
  productQueryValidator,
} from '../middlewares/validators/product.validator';

const router = Router();

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of products
 */
router.get(
  '/',
  validate(productQueryValidator),
  productController.getAll.bind(productController)
);

/**
 * @swagger
 * /products/featured:
 *   get:
 *     summary: Get featured products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: List of featured products
 */
router.get('/featured', productController.getFeatured.bind(productController));

router.get(
  '/slug/:slug',
  validate(productSlugValidator),
  productController.getBySlug.bind(productController)
);

router.get(
  '/:id',
  validate(productIdValidator),
  productController.getById.bind(productController)
);

router.post(
  '/',
  authenticate,
  isAdmin,
  validate(createProductValidator),
  productController.create.bind(productController)
);

router.patch(
  '/:id',
  authenticate,
  isAdmin,
  validate(updateProductValidator),
  productController.update.bind(productController)
);

router.patch(
  '/:id/stock',
  authenticate,
  isAdmin,
  validate(updateStockValidator),
  productController.updateStock.bind(productController)
);

router.patch(
  '/:id/toggle-active',
  authenticate,
  isAdmin,
  validate(productIdValidator),
  productController.toggleActive.bind(productController)
);

router.patch(
  '/:id/toggle-featured',
  authenticate,
  isAdmin,
  validate(productIdValidator),
  productController.toggleFeatured.bind(productController)
);

router.delete(
  '/:id',
  authenticate,
  isAdmin,
  validate(productIdValidator),
  productController.delete.bind(productController)
);

export default router;
