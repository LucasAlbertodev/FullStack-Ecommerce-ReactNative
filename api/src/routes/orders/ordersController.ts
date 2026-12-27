import { Request, Response } from 'express';
import { eq, inArray, InferInsertModel } from 'drizzle-orm';

import { db } from '../../db';
import { orderItemsTable, ordersTable } from '../../db/ordersSchema';
import { CreateOrderDTO } from '../../types/order/interface/order.interface';
import { TypedRequest } from '../../types/express/typedRequest';
import { productsTable } from '../../db/productsSchema';
import { UserPayload } from '../../types/auth/interface/auth.interface';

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

    const [newOrder] = await db
      .insert(ordersTable)
      .values({ userId: req.userId })
      .returning();

    const productIds: number[] = items.map((item: ItemsInputProps) => item.productId);

    const products = await db
      .select()
      .from(productsTable)
      .where(inArray(productsTable.id, productIds));

    const priceFromDb = products.map((product) => product.price);
    console.log('price from db', priceFromDb);

    const orderItems: OrderItemInsert[] = items.map((item: any) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) throw new Error(`Product ${item.productId} not found`);

      return {
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
        orderId: newOrder.id,
      };
    });

    const newOrderItems = await db
      .insert(orderItemsTable)
      .values(orderItems)
      .returning();

    console.log(newOrderItems);

    res.status(201).json({ ...newOrder, items: newOrderItems });
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: 'Invalid order data' });
  }
}

/* TODo: if req.role is admin, return all orders
 if req.role is seller, return orders by sellerId
 else, return only orders filtered by req.userId */
export async function listOrder(req: Request, res: Response) {
  try {
    const user = req as unknown as UserPayload
    if(user.role === 'admin' || user.role === 'seller'){
      const orders = await db.select().from(ordersTable);
      return res.status(200).json(orders);  
    }else {
      throw new Error('Invalid role')
    }
   
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
}

export async function getOrder(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id);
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

    if (orderWithItems.length === 0) {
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
