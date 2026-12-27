import React from 'react';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import { AppWindowMac, Menu, Star } from '@deemlol/next-icons';

type DashBoardLayoutProps = {
  children: React.ReactNode;
};

export default function DashBoardLayout({ children }: DashBoardLayoutProps) {
  const token = cookies().get('token')?.value;

  if (!token) {
    redirect('/login'); // No hace falta return
  }

  return (
    <div className="h-screen flex flex-col">
      <Header />

      <div className="overflow-hidden flex flex-1">
        <SideBar />
        <main className="flex-1 overflow-y-auto bg-gray-100 p-3">
          {children}
        </main>
      </div>

      <MobileNavBar />
    </div>
  );
}

function Header() {
  return (
    <header className="flex items-center justify-between border-b p-3">
      <h1 className="text-xl font-bold">Dashboard</h1>
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-300 text-gray-700 font-semibold">
        VS
      </div>
    </header>
  );
}

function SideBar() {
  return (
    <aside className="w-64 bg-white shadow-md p-4 text-gray-400 border-r gap-3 hidden md:flex flex-col">
      <nav className="flex flex-col p-4 space-y-3 text-gray-600">
        <Link
          href="/dashboard"
          className="hover:bg-gray-100 px-3 py-2 rounded-md font-medium"
        >
          Dashboard
        </Link>
        <Link
          href="/dashboard/products"
          className="hover:bg-gray-100 px-3 py-2 rounded-md font-medium"
        >
          Products
        </Link>
        <Link
          href="/dashboard/orders"
          className="hover:bg-gray-100 px-3 py-2 rounded-md font-medium"
        >
          Orders
        </Link>
      </nav>
    </aside>
  );
}

function MobileNavBar() {
  return (
    <nav className="p-3 pr-10 border-t gap-3 absolute bottom-0 left-0 right-0 bg-white justify-between md:hidden">
  <nav className="flex flex-row p-4 items-center justify-center gap-10 space-x-12 text-gray-600">
        <Link
          href="/dashboard"
          className="hover:bg-gray-100 px-3 py-2 rounded- font-medium text-gray-600 "
        >
          <Menu size={24} />
        </Link>
        <Link
          href="/dashboard/products"
          className="hover:bg-gray-100 px-3 py-2 rounded- font-medium text-gray-600 "
        >
          {' '}
          <Star size={24} />
        </Link>
        <Link
          href="/dashboard/orders"
          className="hover:bg-gray-100 px-3 py-2 rounded- font-medium text-gray-600 "
        >
          <AppWindowMac size={24} />
        </Link>
      </nav> 
   

      
    </nav>
  );
}
