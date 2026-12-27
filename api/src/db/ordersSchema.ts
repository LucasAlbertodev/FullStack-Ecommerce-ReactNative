import {
  doublePrecision,
  integer,
  pgTable,
  timestamp,
  varchar,
  pgEnum,
} from 'drizzle-orm/pg-core';
import { usersTable } from './userSchema';
import { productsTable } from './productsSchema';
import { createInsertSchema } from 'drizzle-zod';
import z from 'zod/v4';
/* 
const orderStatusEnum = pgEnum('order_status', [
  'New',
  'Payed',
  'Shipped',
  'Delivered',
]);
 */
export const ordersTable = pgTable('orders', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  createdAt: timestamp().notNull().defaultNow(),
  status: varchar({ length: 50 }).notNull().default('New'),

  userId: integer()
    .references(() => usersTable.id)
    .notNull(),

  stripePaymentIntentId: varchar({ length: 255 }),
});

export const orderItemsTable = pgTable('order_items', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  orderId: integer()
    .references(() => ordersTable.id)
    .notNull(),
  productId: integer()
    .references(() => productsTable.id)
    .notNull(),
  quantity: integer().notNull(),
  price: doublePrecision().notNull(),
});

export const insertOrderSchema = createInsertSchema(ordersTable).omit({
  userId: true,
  status: true,
  createdAt: true,
});

export const insertOrderItemSchema = createInsertSchema(orderItemsTable, {
  quantity: (schema) => schema.positive(),
}).omit({
  orderId: true,
});

export const insertOrderWithItemsSchema = z.object({
  order: insertOrderSchema,
  items: z.array(insertOrderItemSchema),
});

export const updateOrderSchema = createInsertSchema(ordersTable).pick({
  status: true,
});
