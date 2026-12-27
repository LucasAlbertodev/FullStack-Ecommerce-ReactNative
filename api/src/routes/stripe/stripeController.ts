import { Request, Response } from 'express';
import { and, eq, inArray } from 'drizzle-orm';
import { Stripe } from 'stripe';
import { db } from '../../db';
import { orderItemsTable, ordersTable } from '../../db/ordersSchema';
import { isStaff } from '../../middlewares/authMiddleware';
import { parseId } from '../../utils/parseId';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET!

const PAYABLE_STATUSES = ['New', 'payment_failed'];

// Stripe may deliver events late, twice or out of order, so an event may only
// change an order that is still awaiting payment.
const setPaymentStatus = (paymentIntentId: string, status: string) =>
  db
    .update(ordersTable)
    .set({ status })
    .where(
      and(
        eq(ordersTable.stripePaymentIntentId, paymentIntentId),
        inArray(ordersTable.status, PAYABLE_STATUSES)
      )
    );

export const getKeys = async (req: Request, res: Response) => {
  res.json({ publishableKey: process.env.STRIPE_PUBLISHABLE_KEY });
};

export const createPaymentIntent = async (req: Request, res: Response) => {
  const orderId = parseId(req.body?.orderId);

  if (orderId === null) {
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

  if (!PAYABLE_STATUSES.includes(order.status)) {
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

  // Reuse the order's open intent: a second one could charge the customer twice.
  let paymentIntent = order.stripePaymentIntentId
    ? await stripe.paymentIntents.retrieve(order.stripePaymentIntentId)
    : null;

  if (paymentIntent?.status === 'succeeded' || paymentIntent?.status === 'processing') {
    res.status(409).json({ message: 'Order is not awaiting payment' });
    return;
  }

  if (!paymentIntent || paymentIntent.status === 'canceled') {
    // Concurrent requests share these keys, so Stripe returns the same objects.
    const attempt = `order-${orderId}-${order.stripePaymentIntentId ?? 'first'}`;

    // TODO: Add info about the user
    const newCustomer = await stripe.customers.create(
      {},
      { idempotencyKey: `${attempt}-customer` }
    );

    paymentIntent = await stripe.paymentIntents.create(
      { amount, currency: 'usd', customer: newCustomer.id },
      { idempotencyKey: `${attempt}-intent` }
    );

    await db
      .update(ordersTable)
      .set({ stripePaymentIntentId: paymentIntent.id })
      .where(eq(ordersTable.id, orderId));
  }

  const customerId = paymentIntent.customer as string;

  const ephemeralKey = await stripe.ephemeralKeys.create(
    { customer: customerId },
    { apiVersion: '2025-09-30.clover' }
  );

  res.json({
    paymentIntent: paymentIntent.client_secret,
    ephemeralKey: ephemeralKey.secret, customer: customerId,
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
      await setPaymentStatus(paymentIntent.id, 'Payed');
      break;
    case 'payment_intent.payment_failed':
      const paymentIntentFailed = event.data.object;
      await setPaymentStatus(paymentIntentFailed.id, 'payment_failed');
      break;
    case 'payment_method.attached':
      const paymentMethod = event.data.object;
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

 res.json({received: true});
};



