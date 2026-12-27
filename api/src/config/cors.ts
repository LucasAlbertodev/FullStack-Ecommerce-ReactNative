import { CorsOptions } from 'cors';

export const corsConfig: CorsOptions = {
  origin: function (origin: string | undefined, callBack) {
    const whitelist = [process.env.FRONTEND_URL, 'http://localhost:3001']

    if (whitelist.includes(origin)) {
      callBack(null, true);
    } else {
      callBack(new Error('Error de cors'));
    }
  },
  credentials:true
};
 