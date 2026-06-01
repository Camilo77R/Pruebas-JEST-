import mongoose from 'mongoose';
import 'dotenv/config';

async function conectarDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB conectado');
  } catch (error) {
    console.error('Error al conectar MongoDB', error);
    throw error;
  }
}

export default conectarDB;
