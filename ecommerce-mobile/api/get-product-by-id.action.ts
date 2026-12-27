import { type ProductInfo } from '@/infrastructure/interfaces/productsdb.response';

const API_URL = process.env.EXPO_PUBLIC_API_URL!;

const emptyProduct: ProductInfo = {
  name: 'new product',
  description: '',
  image: '',
  price: 0,
};

export const fetchProductById = async (id: number): Promise<ProductInfo> => {
  const res = await fetch(`${API_URL}/products/${id}`);

  if (!res.ok) {
    console.log('server not response');
    throw new Error(`Product with ${id} was not found`);
  }

  const data: ProductInfo = await res.json();

  return data;
};
