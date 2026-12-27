type Role = 'admin' | 'seller' | 'user';

export interface UserPayload {
    id: number;
    email: string;
    role: Role,
    name: string;
    address?: string;
  }
  
  export interface AuthResponse {
    token: string;
    user: UserPayload;
  }
  