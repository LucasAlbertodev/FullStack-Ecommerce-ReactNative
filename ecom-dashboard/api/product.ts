'use server';

import { API_URL } from '@/config/config';
import { ProductInfo } from '@/interface/productDB.response';

if (!API_URL) {
  throw new Error('API URL not configured');
}

export const fetchProductById = async (id: number): Promise<ProductInfo> => {
  const res = await fetch(`${API_URL}/products/${id}`);

  if (!res.ok) {
    console.log('server not response');
    throw new Error(`Product with ${id} was not found`);
  }

  const data: ProductInfo = await res.json();

  return data;
};

export const listProducts = async (): Promise<ProductInfo[]> => {
  const res = await fetch(`${API_URL}/products`,{
    cache:'no-cache'
  });
  if (!res.ok) {
    console.log('server not response');
    throw new Error('Unable to load products');
  }

  const data: ProductInfo[] = await res.json();
  //console.log(data);
  return data;
};
