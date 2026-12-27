import { ProductInfo } from './productsdb.response';

export interface CreateOrderItemDTO {
  productId: number;
  quantity: number;
  price: number;
}

export interface CreateOrderDTO {
  items: CreateOrderItemDTO[];
}

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  price: number;
  product?: ProductInfo;
}
