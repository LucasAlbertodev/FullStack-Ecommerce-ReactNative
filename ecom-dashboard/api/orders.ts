import { cookies } from 'next/headers';
import { API_URL } from '@/config/config';

export const fetchOrders = async () => {
  try {
    const token = cookies().get('token')?.value;

    const response = await fetch(`${API_URL}/orders`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-type': 'application/json',
      },
    });

    if (!response.ok) {
      console.error(response);
      throw new Error('Failed to fetch orders');
    }

    const data = await response.json();
    //console.log('from fetch oroder',data)
    return data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const fetchOrderById = async (id:number) => {
  try {
    const token = cookies().get('token')?.value;

    const response = await fetch(`${API_URL}/orders/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-type': 'application/json',
      },
    });

    if (!response.ok) {
      console.error(response);
      throw new Error('Failed to fetch order');
    }

    const data = await response.json();
    //console.log('from fetch oroder',data)
    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
};
