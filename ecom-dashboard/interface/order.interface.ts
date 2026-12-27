export interface itemProps {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  price: number;
}

export interface orderProps {
  id: number;
  createdAt: string;
  status: string;
  userId: number;
  items: itemProps[];
}