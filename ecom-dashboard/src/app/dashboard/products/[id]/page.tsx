import { fetchProductById } from '@/api/product';
import ProductListItem from '../ProductListItem';

interface ParamsProp {
    params: {id:string}
}

export default async function ProductPage({params}:ParamsProp) {
 const id = Number(params.id)

  const productDetail = await fetchProductById(id);
  return <div className='max-w-screen-xl mx-auto w-full'>
    <ProductListItem product={productDetail}/>
  </div>
}
