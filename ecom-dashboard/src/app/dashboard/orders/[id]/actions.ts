'use server';

import { API_URL } from '@/config/config';
import {redirect} from 'next/navigation'
import { cookies } from 'next/headers';

export const updateOrderStatus = async (id: number, status: string) => {
    const redirectUrl = `/dashboard/orders/${id}`
  try {
    const token = cookies().get('token')?.value;
    const response = await fetch(`${API_URL}/orders/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      throw new Error('Failed to update order status');
    }

  } catch (error) {
    console.log(error);
  }finally {
    redirect(redirectUrl)
  }
};
