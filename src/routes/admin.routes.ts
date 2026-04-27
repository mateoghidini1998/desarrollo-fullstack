import { Router } from 'express';
import { orderController } from '../controllers/order.controller';
import { userController } from '../controllers/user.controller';
import { authenticate, isAdmin } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validation.middleware';
import {
  orderIdValidator,
  updateOrderStatusValidator,
} from '../middlewares/validators/order.validator';
import { param, body } from 'express-validator';

const router = Router();

router.use(authenticate, isAdmin);

router.get('/orders', orderController.getAllOrders.bind(orderController));

router.get(
  '/orders/:id',
  validate(orderIdValidator),
  orderController.getOrderById.bind(orderController)
);

router.patch(
  '/orders/:id/status',
  validate(updateOrderStatusValidator),
  orderController.updateStatus.bind(orderController)
);

router.patch(
  '/orders/:id/cancel',
  validate(orderIdValidator),
  orderController.adminCancelOrder.bind(orderController)
);

router.get('/users', userController.getAll.bind(userController));

router.get(
  '/users/:id',
  validate([param('id').isUUID().withMessage('ID de usuario inválido')]),
  userController.getById.bind(userController)
);

router.patch(
  '/users/:id/role',
  validate([
    param('id').isUUID().withMessage('ID de usuario inválido'),
    body('role').isIn(['admin', 'customer']).withMessage('Rol inválido'),
  ]),
  userController.updateRole.bind(userController)
);

router.patch(
  '/users/:id/toggle-active',
  validate([param('id').isUUID().withMessage('ID de usuario inválido')]),
  userController.toggleActive.bind(userController)
);

router.delete(
  '/users/:id',
  validate([param('id').isUUID().withMessage('ID de usuario inválido')]),
  userController.delete.bind(userController)
);

export default router;
