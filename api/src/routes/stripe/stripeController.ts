import { Request, Response } from 'express';
import { eq } from 'drizzle-orm';
import { Stripe } from 'stripe';
import { db } from '../../db';
import { orderItemsTable, ordersTable } from '../../db/ordersSchema';
import { isStaff } from '../../middlewares/authMiddleware';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET!

export const getKeys = async (req: Request, res: Response) => {
  res.json({ publishableKey: process.env.STRIPE_PUBLISHABLE_KEY });
};

export const createPaymentIntent = async (req: Request, res: Response) => {
  const orderId = Number(req.body?.orderId);

  if (!Number.isInteger(orderId)) {
    res.status(400).json({ message: 'Invalid order id' });
    return;
  }

  const [order] = await db
    .select()
    .from(ordersTable)
    .where(eq(ordersTable.id, orderId));

  if (!order || (!isStaff(req.role) && order.userId !== req.userId)) {
    res.status(404).json({ message: 'Order not found' });
    return;
  }

  if (order.status !== 'New' && order.status !== 'payment_failed') {
    res.status(409).json({ message: 'Order is not awaiting payment' });
    return;
  }

  const orderItems = await db
    .select()
    .from(orderItemsTable)
    .where(eq(orderItemsTable.orderId, orderId));

  const total = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const amount = Math.round(total * 100);

  if(amount === 0) {
    res.status(400).json({message:'Order total is 0'});
    return;
  }
  // TODO: Add info about the user
  const customer = await stripe.customers.create();

  const ephemeralKey = await stripe.ephemeralKeys.create(
    { customer: customer.id },
    { apiVersion: '2025-09-30.clover' }
  );

  //TODO: calculate amoutn dynamicable
  const paymentIntent = await stripe.paymentIntents.create({
    amount: amount,
    currency: 'usd',
    customer: customer.id,
  });

  await db
    .update(ordersTable)
    .set({ stripePaymentIntentId: paymentIntent.id })
    .where(eq(ordersTable.id, orderId));

  res.json({
    paymentIntent: paymentIntent.client_secret,
    ephemeralKey: ephemeralKey.secret, customer: customer.id,
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
  });
};

export const webHook = async (req:Request, res:Response) => {
  const signature = req.headers['stripe-signature']!;
  let event

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      STRIPE_WEBHOOK_SECRET
    ); 
    console.log('Event received: ', event)
  } catch (error) {
    console.log(`⚠️ Webhook signature verification failed.`, (error as Error).message);
    return res.sendStatus(400);
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      await db
        .update(ordersTable)
        .set({ status: 'Payed' })
        .where(eq(ordersTable.stripePaymentIntentId, paymentIntent.id));
      break;
    case 'payment_intent.payment_failed':
      const paymentIntentFailed = event.data.object;
      await db
        .update(ordersTable)
        .set({ status: 'payment_failed' })
        .where(eq(ordersTable.stripePaymentIntentId, paymentIntentFailed.id));
      break;
    case 'payment_method.attached':
      const paymentMethod = event.data.object;
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

 res.json({received: true});
};



