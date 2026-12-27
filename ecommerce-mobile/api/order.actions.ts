import {
  CreateOrderDTO,
  OrderItem,
} from '@/infrastructure/interfaces/order.interface';
import { useAuth } from '@/presentation/store/authStore';

const API_URL = process.env.EXPO_PUBLIC_API_URL!;

export interface OrderResponse {
  user: any;
  id: number;
  userId: number;
  items: OrderItem[];
}

export const createOrder = async ({items}: CreateOrderDTO): Promise<OrderResponse> => {
  const token = useAuth.getState().token!;

  const res = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ order: {}, items }),
  });

  const data = await res.json();

  if (!res.ok) {
    console.log(data);
    throw new Error('Failed to create order');
  }

  return data as OrderResponse;
};
