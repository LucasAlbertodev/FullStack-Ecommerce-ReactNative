import { Router } from 'express';
import { validateData } from '../../middlewares/validationMiddlewares';
import { verifySeller, verifyToken } from '../../middlewares/authMiddleware';

import {
  createOrder,
  getOrder,
  listOrder,
  updateOrder,
} from '../orders/ordersController';
import {insertOrderWithItemsSchema, updateOrderSchema } from '../../db/ordersSchema';

const router = Router();

router.post('/', verifyToken, validateData(insertOrderWithItemsSchema), createOrder);
router.get('/', verifyToken, listOrder);
router.get('/:id', verifyToken, getOrder);
router.put('/:id', verifyToken, verifySeller, validateData(updateOrderSchema), updateOrder);

export default router;
