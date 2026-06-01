import request from 'supertest';
import { jest } from '@jest/globals';

const saveMock = jest.fn();

const Producto = jest.fn().mockImplementation((data) => ({
  ...data,
  save: saveMock,
}));

Producto.find = jest.fn();
Producto.findById = jest.fn();
Producto.findByIdAndUpdate = jest.fn();
Producto.findByIdAndDelete = jest.fn();

await jest.unstable_mockModule('../../models/producto.js', () => ({
  default: Producto,
}));

const { default: app } = await import('../../app.js');

function buildLeanQuery(result) {
  return {
    lean: jest.fn().mockResolvedValue(result),
  };
}

describe('API productos', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debe crear un producto', async () => {
    const newProduct = {
      codigo: 1,
      nombre: 'Camiseta',
      precio: 50000,
      categoria: 'Ropa',
    };

    const savedProduct = {
      _id: 'abc123',
      ...newProduct,
    };

    saveMock.mockResolvedValue(savedProduct);

    const response = await request(app).post('/api/productos').send(newProduct);

    expect(Producto).toHaveBeenCalledWith(newProduct);
    expect(saveMock).toHaveBeenCalledTimes(1);
    expect(response.status).toBe(201);
    expect(response.body).toEqual({
      success: true,
      data: savedProduct,
      message: 'Producto creado correctamente',
    });
  });

  test('debe listar los productos', async () => {
    const products = [
      { _id: '1', codigo: 1, nombre: 'Camiseta', precio: 50000, categoria: 'Ropa' },
      { _id: '2', codigo: 2, nombre: 'Tenis', precio: 90000, categoria: 'Calzado' },
    ];

    Producto.find.mockReturnValue(buildLeanQuery(products));

    const response = await request(app).get('/api/productos');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      data: products,
    });
  });

  test('debe obtener un producto por id', async () => {
    const product = {
      _id: '1',
      codigo: 1,
      nombre: 'Camiseta',
      precio: 50000,
      categoria: 'Ropa',
    };

    Producto.findById.mockReturnValue(buildLeanQuery(product));

    const response = await request(app).get('/api/productos/1');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      data: product,
    });
  });

  test('debe responder 404 cuando el producto no existe', async () => {
    Producto.findById.mockReturnValue(buildLeanQuery(null));

    const response = await request(app).get('/api/productos/999');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      success: false,
      message: 'Producto no encontrado',
    });
  });

  test('debe actualizar un producto', async () => {
    const updatedProduct = {
      _id: '1',
      codigo: 1,
      nombre: 'Camiseta Premium',
      precio: 60000,
      categoria: 'Ropa',
    };

    Producto.findByIdAndUpdate.mockResolvedValue(updatedProduct);

    const response = await request(app)
      .put('/api/productos/1')
      .send({ nombre: 'Camiseta Premium', precio: 60000 });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      data: updatedProduct,
      message: 'Producto actualizado correctamente',
    });
  });

  test('debe eliminar un producto', async () => {
    const deletedProduct = {
      _id: '1',
      codigo: 1,
      nombre: 'Camiseta',
      precio: 50000,
      categoria: 'Ropa',
    };

    Producto.findByIdAndDelete.mockResolvedValue(deletedProduct);

    const response = await request(app).delete('/api/productos/1');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      data: deletedProduct,
      message: 'Producto eliminado correctamente',
    });
  });
});
