import Producto from '../models/producto.js';

function sendErrorResponse(res, statusCode, message) {
  return res.status(statusCode).json({
    success: false,
    message,
  });
}

export async function crearProducto(req, res) {
  try {
    const nuevoProducto = new Producto(req.body);
    const productoGuardado = await nuevoProducto.save();

    return res.status(201).json({
      success: true,
      data: productoGuardado,
      message: 'Producto creado correctamente',
    });
  } catch (error) {
    return sendErrorResponse(res, 400, error.message);
  }
}

export async function obtenerProductos(req, res) {
  try {
    const productos = await Producto.find().lean();

    return res.json({
      success: true,
      data: productos,
    });
  } catch (error) {
    return sendErrorResponse(res, 500, error.message);
  }
}

export async function obtenerProducto(req, res) {
  try {
    const producto = await Producto.findById(req.params.id).lean();

    if (!producto) {
      return sendErrorResponse(res, 404, 'Producto no encontrado');
    }

    return res.json({
      success: true,
      data: producto,
    });
  } catch (error) {
    return sendErrorResponse(res, 500, error.message);
  }
}

export async function actualizarProducto(req, res) {
  try {
    const productoActualizado = await Producto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!productoActualizado) {
      return sendErrorResponse(res, 404, 'Producto no encontrado');
    }

    return res.json({
      success: true,
      data: productoActualizado,
      message: 'Producto actualizado correctamente',
    });
  } catch (error) {
    return sendErrorResponse(res, 400, error.message);
  }
}

export async function eliminarProducto(req, res) {
  try {
    const productoEliminado = await Producto.findByIdAndDelete(req.params.id);

    if (!productoEliminado) {
      return sendErrorResponse(res, 404, 'Producto no encontrado');
    }

    return res.json({
      success: true,
      data: productoEliminado,
      message: 'Producto eliminado correctamente',
    });
  } catch (error) {
    return sendErrorResponse(res, 500, error.message);
  }
}
