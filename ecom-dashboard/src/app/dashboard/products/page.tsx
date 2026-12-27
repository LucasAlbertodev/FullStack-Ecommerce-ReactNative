import Link from 'next/link';
import { listProducts } from '@/api/product';
import ProductListItem from './ProductListItem';
import { Plus } from '@deemlol/next-icons';

export default async function ProductPage() {
  const products = await listProducts();
  //istProducts().then(console.log);

  return (
    <div className="flex flex-row flex-wrap gap-4 max-w-[1400px] mx-auto w-full">

      <Link href="/dashboard/products/create">
        <div className="w-full h-full min-w-[300px] flex items-center justify-center p-5 rounded-lg shadow-md bg-white hover:shadow-lg transition flex-1">  
            <Plus size={34} color='#7397B1'  />
        </div>
      </Link>
      
      {products.map((product) => (
        <ProductListItem key={product.id} product={product}/>
      ))}
    </div>
  );
}
