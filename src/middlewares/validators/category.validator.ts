import { body, param } from 'express-validator';

export const createCategoryValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('El nombre es requerido')
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('La descripción no puede exceder 1000 caracteres'),

  body('imageUrl')
    .optional()
    .trim()
    .isURL()
    .withMessage('Debe ser una URL válida'),
];

export const updateCategoryValidator = [
  param('id')
    .isUUID()
    .withMessage('ID de categoría inválido'),

  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('La descripción no puede exceder 1000 caracteres'),

  body('imageUrl')
    .optional()
    .trim()
    .isURL()
    .withMessage('Debe ser una URL válida'),

  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive debe ser booleano'),
];

export const categoryIdValidator = [
  param('id')
    .isUUID()
    .withMessage('ID de categoría inválido'),
];

export const categorySlugValidator = [
  param('slug')
    .trim()
    .notEmpty()
    .withMessage('El slug es requerido'),
];
