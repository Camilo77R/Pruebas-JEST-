import 'dotenv/config';

import app from './app.js';
import conectarDB from './config/db.js';

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await conectarDB();
    app.listen(PORT, () => {
      console.log(`Servidor en puerto ${PORT}`);
    });
  } catch (error) {
    console.error('No se pudo iniciar el servidor', error);
    process.exit(1);
  }
}

startServer();
