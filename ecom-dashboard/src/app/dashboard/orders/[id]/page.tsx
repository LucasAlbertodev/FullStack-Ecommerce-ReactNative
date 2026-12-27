import dayjs from 'dayjs';

import StatusSelector from './StatusSelector';
import { fetchOrderById } from '@/api/orders';
import { fetchProductById } from '@/api/product';
import { itemProps, orderProps } from '@/interface/order.interface';
import { ProductInfo } from '@/interface/productDB.response';

export default async function OrderPage({
  params,
}: {
  params: { id: string };
}) {
  const order: orderProps = await fetchOrderById(Number(params.id));

  if (!order) {
    return (
      <div className="p-4 rounded border border-red-300 bg-red-50 text-red-600">
        Order not found
      </div>
    );
  }

  const productIds = order.items.map((item) => item?.productId);

  const products: ProductInfo[] = await Promise.all(
    productIds.map(async (productId) => {
      try {
        const resp = await fetchProductById(productId);
        console.log(resp);
        const {id,name, description,image,price} = resp

        return {
          id : id, name: name,description: description,image: image || undefined, price: price
        } as ProductInfo

      } catch (error) {
        console.log(error);
        return null as unknown as ProductInfo;
      }
    })
  );

  return (
    <div className="w-full max-w-3xl mx-auto bg-white shadow-md rounded-lg overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <p className="font-bold text-lg text-typography-200">
          Order #{order.id}
        </p>
        <p className="text-sm text-gray-500">
          {dayjs(order.createdAt).format('DD/MM/YYYY HH:mm')}
        </p>

        <div className="mt-3 w-48">
          <StatusSelector status={order?.status} id={order?.id} />
        </div>
      </div>

      {/* Items */}
      <h2 className="px-4 pt-4 text-gray-500 font-semibold">Items</h2>
      <div className="divide-y divide-gray-200">
        {order.items.length > 0 ? (
          order.items.map((item: itemProps, index: number) => {
            const product = products[index]
            return product ? (
              <div
                key={item?.id}
                className="flex items-center justify-between p-4 text-sm text-gray-600"
              >
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-gray-400 text-xs">
                    Product ID: {item.productId}
                  </p>
                </div>
                <p>
                  {item.quantity} × ${item.price}
                </p>
              </div>
            ) : (
              <p
                className="p-4 text-sm text-red-500 text-center"
              >
                Product not found
              </p>
            );
          })
        ) : (
          <p className="p-4 text-sm text-red-500">No items in this order</p>
        )}
      </div>
    </div>
  );
}
