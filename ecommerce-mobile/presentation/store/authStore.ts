import { create } from 'zustand';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '@/infrastructure/interfaces/user.interface';
import { login, register } from '@/api/auth.actions';
//import { SecureStorageAdapter } from '@/helpers/adapters/secure-storage.adapters';

export type AuthStatus = 'authenticated' | 'unauthenticated' | 'checking';

export interface AuthState {
  status: AuthStatus;
  token?: string;
  user?: User;

  signIn     : (email:string,password:string) => Promise<boolean>; 
  register   : (email:string, fullName:string, password:string, address?:string) => Promise<boolean>;
  checkStatus: () => Promise<void>;
  logout     : () => Promise<void>;

  changeStatus: (token?: string, user?: User) => Promise<boolean>;
}

export const useAuth = create<AuthState>()( (set, get) => ({
  status:'checking',
  token:undefined,
  user:undefined,

  changeStatus:async(token?:string, user?:User) =>{
    if(!token || !user){
      set({status:'unauthenticated', token:undefined, user:undefined})
      AsyncStorage.removeItem('token')
      return false;
    }

    set({
      status:'authenticated',
      token:token,
      user:user,
    })

    await AsyncStorage.setItem('token', token)

    return true;
  },

  signIn: async (email:string, password:string) => {   
    const resp = await login(email,password);
    return get().changeStatus(resp?.token, resp?.user);
  },

  register: async (email:string, fullName:string, password:string, address?:string) => {
    const resp = await register(email,fullName,password,address);
    return get().changeStatus(resp?.token, resp?.user);
  },

  checkStatus: async () => {
    
    const storedToken = await AsyncStorage.getItem('token');
    
    if(!storedToken){
      set({token:undefined,status:'unauthenticated',});
      return;
    }
    set({
      token:storedToken,
      status:'authenticated',
    })

    //todo securestorage
    return;
  },
  
  logout: async () => {
    await AsyncStorage.removeItem('token')
    set({status:'unauthenticated', token:undefined, user:undefined})
  }

}));
