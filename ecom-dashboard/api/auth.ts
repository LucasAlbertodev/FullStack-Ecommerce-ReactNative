import { API_URL } from '@/config/config';
import { type User } from '../interface/user.interface';

if (!API_URL) {
  throw new Error('API URL not configured');
}

interface Authresponse {
  id: number;
  email: string;
  role: string;
  name: string;
  address: string | null;
  token: string;
}

const returnUserToken = (data: Authresponse): { user: User; token: string } => {
  const { token, ...user } = data;
  return {
    user,
    token,
  };
};

export const register = async (
  email: string,
  password: string,
  name: string,
  address?: string
) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password, name, address }),
  });

  const data: Authresponse = await res.json();
  if (!res.ok) {
    throw Error('Failed to register');
  }
  return returnUserToken(data);
};

export const login = async (email: string, password: string) => {
  email = email.toLowerCase();


  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data: Authresponse = await res.json();
    console.log(data);
    if (!res.ok) {
      throw new Error('Failed to login');
    }

    return returnUserToken(data);
  } catch (error) {
    console.log(error);
    // throw new Error('User and/or password not valid');
    return null;
  }
};
