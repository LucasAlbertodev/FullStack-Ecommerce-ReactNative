'use server';
import { login } from '@/api/auth';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function handleLogin(email: string, password: string) {
  let redirectUrl = `/login?errorMessage=${encodeURIComponent(
    'Failed to login'
  )}`;

  try {
    const res = await login(email, password);
    //console.log('from authactions',res)
    if (res?.token) {
      cookies().set('token', res.token);
      redirectUrl = '/dashboard';
    }
    redirect(`/login?errorMessage=${encodeURIComponent('Invalid credentials')}`);
    
  } catch (error) {
    console.log(error);
    redirect(`/login?errorMessage=${encodeURIComponent('Invalid credentials')}`);
  } finally {
    redirect(redirectUrl);
  }
}
