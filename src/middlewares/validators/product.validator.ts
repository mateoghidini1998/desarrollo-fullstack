import { body, param, query } from 'express-validator';

export const createProductValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('El nombre es requerido')
    .isLength({ min: 2, max: 200 })
    .withMessage('El nombre debe tener entre 2 y 200 caracteres'),

  body('description')
    .trim()
    .notEmpty()
    .withMessage('La descripción es requerida'),

  body('price')
    .notEmpty()
    .withMessage('El precio es requerido')
    .isFloat({ min: 0 })
    .withMessage('El precio debe ser un número positivo'),

  body('salePrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('El precio de oferta debe ser un número positivo'),

  body('stock')
    .notEmpty()
    .withMessage('El stock es requerido')
    .isInt({ min: 0 })
    .withMessage('El stock debe ser un número entero positivo'),

  body('sku')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('El SKU no puede exceder 100 caracteres'),

  body('brand')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('La marca no puede exceder 100 caracteres'),

  body('imageUrl')
    .optional()
    .trim()
    .isURL()
    .withMessage('Debe ser una URL válida'),

  body('images')
    .optional()
    .isArray()
    .withMessage('Images debe ser un array'),

  body('specifications')
    .optional()
    .isObject()
    .withMessage('Specifications debe ser un objeto'),

  body('categoryId')
    .notEmpty()
    .withMessage('La categoría es requerida')
    .isUUID()
    .withMessage('ID de categoría inválido'),

  body('isFeatured')
    .optional()
    .isBoolean()
    .withMessage('isFeatured debe ser booleano'),
];

export const updateProductValidator = [
  param('id')
    .isUUID()
    .withMessage('ID de producto inválido'),

  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 200 })
    .withMessage('El nombre debe tener entre 2 y 200 caracteres'),

  body('description')
    .optional()
    .trim(),

  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('El precio debe ser un número positivo'),

  body('salePrice')
    .optional({ values: 'null' })
    .isFloat({ min: 0 })
    .withMessage('El precio de oferta debe ser un número positivo'),

  body('stock')
    .optional()
    .isInt({ min: 0 })
    .withMessage('El stock debe ser un número entero positivo'),

  body('categoryId')
    .optional({ values: 'null' })
    .isUUID()
    .withMessage('ID de categoría inválido'),

  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive debe ser booleano'),

  body('isFeatured')
    .optional()
    .isBoolean()
    .withMessage('isFeatured debe ser booleano'),
];

export const productIdValidator = [
  param('id')
    .isUUID()
    .withMessage('ID de producto inválido'),
];

export const productSlugValidator = [
  param('slug')
    .trim()
    .notEmpty()
    .withMessage('El slug es requerido'),
];

export const updateStockValidator = [
  param('id')
    .isUUID()
    .withMessage('ID de producto inválido'),

  body('quantity')
    .notEmpty()
    .withMessage('La cantidad es requerida')
    .isInt()
    .withMessage('La cantidad debe ser un número entero'),
];

export const productQueryValidator = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('La página debe ser un número entero positivo'),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('El límite debe estar entre 1 y 100'),

  query('minPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('El precio mínimo debe ser positivo'),

  query('maxPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('El precio máximo debe ser positivo'),
];
