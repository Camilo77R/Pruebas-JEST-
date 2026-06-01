import express from 'express';
import cors from 'cors';

import productoRouter from './routes/producto.js';

export function createApp() {
  const app = express();

  app.use(express.json());
  app.use(cors());
  app.use('/api/productos', productoRouter);

  return app;
}

const app = createApp();

export default app;
