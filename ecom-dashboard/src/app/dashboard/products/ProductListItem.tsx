import Link from 'next/link';
import Image from 'next/image';
import { ProductInfo } from '@/interface/productDB.response';
import NoImage from '../../../../assets/image/no-product-image.png'

export interface ProductListItemProps {
  product: ProductInfo;
}

const ProductListItem = ({ product }: ProductListItemProps) => {
  return (
    <Link
      href={`/dashboard/products/${product.id}`}
      className="flex flex-1 min-w-[300px]"
    >
      <div className="p-5 rounded-lg shadow-md bg-white hover:shadow-lg transition flex-1">
        <div className="relative w-full h-[240px] mb-6">
           <Image
            src={product.image ? product.image : NoImage }
            alt={`${product.name} image`}
            fill
            className="object-contain rounded-md"
            sizes="(max-width: 768px) 100vw, 300px"
            priority
          /> 
        </div>
        <p className="text-sm font-normal mb-2 text-gray-600">
          {product.name}
        </p>
        <h3 className="text-xl font-extrabold mb-4 text-gray-900">
          ${product.price}
        </h3>
      </div>
    </Link>
  );
};

export default ProductListItem;
