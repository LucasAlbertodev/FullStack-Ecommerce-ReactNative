import { Request, Response } from 'express';
import { eq, inArray, InferInsertModel } from 'drizzle-orm';

import { db } from '../../db';
import { orderItemsTable, ordersTable } from '../../db/ordersSchema';
import { CreateOrderDTO } from '../../types/order/interface/order.interface';
import { TypedRequest } from '../../types/express/typedRequest';
import { productsTable } from '../../db/productsSchema';
import { isStaff } from '../../middlewares/authMiddleware';
import { parseId } from '../../utils/parseId';

type OrderItemInsert = InferInsertModel<typeof orderItemsTable>;

interface ItemsInputProps {
  productId: number;
  quantity: number;
  price: number;
}

export async function createOrder(
  req: TypedRequest<CreateOrderDTO>,
  res: Response
) {
  try {
    const { items } = req.body;

    if (!req.userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    if (!items?.length) {
      return res.status(400).json({ message: 'Invalid order data' });
    }

    const productIds: number[] = items.map((item: ItemsInputProps) => item.productId);

    const products = await db
      .select()
      .from(productsTable)
      .where(inArray(productsTable.id, productIds));

    const priceFromDb = products.map((product) => product.price);
    console.log('price from db', priceFromDb);

    const orderItems: Omit<OrderItemInsert, 'orderId'>[] = items.map((item: any) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) throw new Error(`Product ${item.productId} not found`);

      return {
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
      };
    });

    const userId = req.userId;
    const order = await db.transaction(async (tx) => {
      const [newOrder] = await tx
        .insert(ordersTable)
        .values({ userId })
        .returning();

      const newOrderItems = await tx
        .insert(orderItemsTable)
        .values(orderItems.map((item) => ({ ...item, orderId: newOrder.id })))
        .returning();

      return { ...newOrder, items: newOrderItems };
    });

    res.status(201).json(order);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: 'Invalid order data' });
  }
}

// Staff see every order; customers see only their own.
// TODO: if req.role is seller, return orders by sellerId
export async function listOrder(req: Request, res: Response) {
  try {
    const orders = await db
      .select()
      .from(ordersTable)
      .where(isStaff(req.role) ? undefined : eq(ordersTable.userId, req.userId!));

    res.status(200).json(orders);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
}

export async function getOrder(req: Request, res: Response) {
  try {
    const id = parseId(req.params.id);

    if (id === null) {
      res.status(404).json('Order not found');
      return;
    }
    // TODO: required to setup the relationship
    // const result = await db.query.ordersTable.findFirst({
    //   where: eq(ordersTable.id, id),
    //   with: {
    //     items: true,
    //   },
    // });

    const orderWithItems = await db
      .select()
      .from(ordersTable)
      .where(eq(ordersTable.id, id))
      .leftJoin(orderItemsTable, eq(ordersTable.id, orderItemsTable.orderId));

    const canView =
      isStaff(req.role) || orderWithItems[0]?.orders.userId === req.userId;

    if (orderWithItems.length === 0 || !canView) {
      res.status(404).json('Order not found');
      return;
    }

    const orderMerged = {
      ...orderWithItems[0].orders,
      items: orderWithItems.map((order) => order.order_items),
    };

    res.status(200).json(orderMerged);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
}

export async function updateOrder(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id);

    const [updateOrder] = await db
      .update(ordersTable)
      .set(req.body)
      .where(eq(ordersTable.id, id))
      .returning();

    if (!updateOrder) {
      res.status(404).json('Order not found');
      return;
    }

    res.status(200).json(updateOrder);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
}
