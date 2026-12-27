import {Router} from 'express';
import { createPaymentIntent, getKeys, webHook } from './stripeController';
import { verifyToken } from '../../middlewares/authMiddleware';

const router = Router();

router.get('/keys', getKeys)
router.post('/payment-intent', verifyToken, createPaymentIntent);
router.post('/webhook', webHook);

export default router;