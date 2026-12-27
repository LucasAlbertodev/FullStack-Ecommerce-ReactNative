import {create} from 'zustand';
import { ProductInfo } from '@/infrastructure/interfaces/productsdb.response';

interface CartItem {
    product : ProductInfo;
    quantity: number;
  }
  
interface CartStore {
    items     : CartItem[];
    addProduct: (product: ProductInfo) => void;
    resetCart : () => void;
  }
  
export const useCart = create<CartStore>((set)=>({
    items:[],

    addProduct: 
     // TODO: if already is cart, increase quantity, else, add a new item
    (product) => set((state) => ({items: [...state.items, {product, quantity:1}]})),
    
    resetCart: () => set({items:[]})
}));

