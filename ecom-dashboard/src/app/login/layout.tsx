import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import React from 'react';

type DashBoardLayoutProps = {
    children: React.ReactNode;
}

export default function LoginLayout({children}: DashBoardLayoutProps) {
    
  const token = cookies().get('token')?.value;
  if (!!token) {
    return redirect('/dashboard');
  }
  return <div>{children}</div>;
}
