import Link from "next/link";

import { fetchOrders } from "@/api/orders";
import dayjs from 'dayjs';

interface OrdersProps {
    id: number,
    createdAt: string,
    status: string,
    userId: number
}

export default async function OrdersPage() {
    const orders:OrdersProps[] = await fetchOrders();

    //console.log('from my component',orders)
  return (
    <div className="w-full max-w-screen-lg bg-white shadow-md rounded-lg overflow-hidden">
    {/* Header Row */}
    <div className="flex p-4 border-b border-gray-200 gap-4">
      <span className="font-bold text-typography-200">Id</span>
      <span className="font-bold text-typography-200">Date</span>
      <span className="ml-auto font-bold text-typography-200">Status</span>
    </div>

    {/* Orders List */}
    {orders.map((order) => (
      <Link
        href={`/dashboard/orders/${order.id}`}
        key={order.id}
        className="flex p-4 border-b border-gray-200 gap-4 hover:bg-gray-50 transition"
      >
        <span className="text-typography-400">{order.id}</span>
        <span className="text-typography-400">{dayjs(order.createdAt).format('DD/MM/YYYY HH:mm')}</span>
        <span className="ml-auto text-typography-400">{order.status}</span>
      </Link>
    ))}
  </div>
  )
}
