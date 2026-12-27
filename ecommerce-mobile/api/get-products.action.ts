import { ProductInfo } from '@/infrastructure/interfaces/productsdb.response';

const API_URL = process.env.EXPO_PUBLIC_API_URL!;

export const listProducts = async (): Promise<ProductInfo[]> => {
  const res = await fetch(`${API_URL}/products`);
  if (!res.ok) {
    console.log('server not response');
    throw new Error('Unable to load products');
  }

  const data: ProductInfo[] = await res.json();
  //console.log(data);
  return data;
};
