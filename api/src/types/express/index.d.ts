// to make the file a module and avoid the TypeScript error

export {};

declare global {
  namespace Express {
    export interface Request {
      userId?: number;
      cleanBody?: unknown |{} | any;
      //cleanBody?: T;
      role?:string;
    }
  }
}


/* import 'express';
declare module 'express-serve-static-core' {
  interface Request {
    userId?: string;
    role?: string;
  }
}
 */