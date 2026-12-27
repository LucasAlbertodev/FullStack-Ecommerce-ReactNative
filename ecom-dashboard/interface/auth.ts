
export type AuthStatus = 'authenticated' | 'unauthenticated' | 'checking';

export interface User {
  id: number;
  email: string;
  fullName: string;
  address?: string;
}

export interface AuthContextType {
  status: AuthStatus;
  token?: string;
  user?: User;
  signIn: (email: string, password: string) => Promise<boolean>;
  register: (email: string, fullName: string, password: string, address?: string) => Promise<boolean>;
  checkStatus: () => void;
  logout: () => void;
}
