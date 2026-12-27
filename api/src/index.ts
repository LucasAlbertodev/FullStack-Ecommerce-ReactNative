import express,{json, urlencoded} from 'express';
import productsRoutes from './routes/products/index';
import authRoutes from './routes/auth/index'
import ordersRoutes from './routes/orders/index'
import stripeRoutes from '../src/routes/stripe/index'

import serverless from 'serverless-http';

const PORT = process.env.PORT;
const app = express();

app.use(json());
app.use(urlencoded({extended: false}));

app.use('/products', productsRoutes);
app.use('/auth', authRoutes);
app.use('/orders', ordersRoutes);
app.use('/stripe', stripeRoutes);

app.listen(PORT, () => {
  console.log(`Listen on port: ${PORT}`);
});

export const handler = serverless(app);

