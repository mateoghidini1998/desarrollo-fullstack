import { body, param } from 'express-validator';

export const createOrderValidator = [
  body('items')
    .isArray({ min: 1 })
    .withMessage('Debe incluir al menos un producto'),

  body('items.*.productId')
    .notEmpty()
    .withMessage('El ID del producto es requerido')
    .isUUID()
    .withMessage('ID de producto inválido'),

  body('items.*.quantity')
    .notEmpty()
    .withMessage('La cantidad es requerida')
    .isInt({ min: 1 })
    .withMessage('La cantidad debe ser al menos 1'),

  body('shippingAddress')
    .trim()
    .notEmpty()
    .withMessage('La dirección de envío es requerida'),

  body('shippingCity')
    .trim()
    .notEmpty()
    .withMessage('La ciudad es requerida'),

  body('shippingPostalCode')
    .trim()
    .notEmpty()
    .withMessage('El código postal es requerido'),

  body('shippingCountry')
    .trim()
    .notEmpty()
    .withMessage('El país es requerido'),

  body('notes')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Las notas no pueden exceder 1000 caracteres'),
];

export const orderIdValidator = [
  param('id')
    .isUUID()
    .withMessage('ID de pedido inválido'),
];

export const orderNumberValidator = [
  param('orderNumber')
    .trim()
    .notEmpty()
    .withMessage('El número de pedido es requerido'),
];

export const updateOrderStatusValidator = [
  param('id')
    .isUUID()
    .withMessage('ID de pedido inválido'),

  body('status')
    .optional()
    .isIn(['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'])
    .withMessage('Estado de pedido inválido'),

  body('paymentStatus')
    .optional()
    .isIn(['pending', 'paid', 'failed', 'refunded'])
    .withMessage('Estado de pago inválido'),
];
