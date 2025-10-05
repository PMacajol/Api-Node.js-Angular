// rutas/productos.js
const express = require("express");
const router = express.Router();
const { sql, obtenerConexion } = require("../conexion");

// Listar todos los productos
router.get("/", async (req, res) => {
  try {
    const pool = await obtenerConexion();
    const resultado = await pool
      .request()
      .execute("dbo.sp_obtener_todos_productos");
    res.json(resultado.recordset);
  } catch (err) {
    res
      .status(500)
      .json({ mensaje: "Error al listar productos", error: err.message });
  }
});

// Obtener un producto por Id
router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const pool = await obtenerConexion();
    const resultado = await pool
      .request()
      .input("Id", sql.Int, id)
      .execute("dbo.sp_obtener_producto");

    if (resultado.recordset.length === 0)
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    res.json(resultado.recordset[0]);
  } catch (err) {
    res
      .status(500)
      .json({ mensaje: "Error al obtener producto", error: err.message });
  }
});

// Crear producto
router.post("/", async (req, res) => {
  try {
    const { codigo, descripcion } = req.body;
    const pool = await obtenerConexion();
    const peticion = pool.request();
    peticion.input("Codigo", sql.VarChar(50), codigo);
    peticion.input("Descripcion", sql.VarChar(255), descripcion);
    peticion.output("NuevoId", sql.Int);
    const resultado = await peticion.execute("dbo.sp_crear_producto");
    const nuevoId = resultado.output.NuevoId;
    res.status(201).json({ id: nuevoId });
  } catch (err) {
    res
      .status(500)
      .json({ mensaje: "Error al crear producto", error: err.message });
  }
});

// Actualizar producto
router.put("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { codigo, descripcion } = req.body;
    const pool = await obtenerConexion();
    const resultado = await pool
      .request()
      .input("Id", sql.Int, id)
      .input("Codigo", sql.VarChar(50), codigo)
      .input("Descripcion", sql.VarChar(255), descripcion)
      .execute("dbo.sp_actualizar_producto");

    const filas = resultado.recordset[0].FilasAfectadas;
    if (filas === 0)
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    res.json({ mensaje: "Producto actualizado" });
  } catch (err) {
    res
      .status(500)
      .json({ mensaje: "Error al actualizar producto", error: err.message });
  }
});

// Eliminar producto
router.delete("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const pool = await obtenerConexion();
    const resultado = await pool
      .request()
      .input("Id", sql.Int, id)
      .execute("dbo.sp_eliminar_producto");

    const filas = resultado.recordset[0].FilasAfectadas;
    if (filas === 0)
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    res.json({ mensaje: "Producto eliminado" });
  } catch (err) {
    res
      .status(500)
      .json({ mensaje: "Error al eliminar producto", error: err.message });
  }
});

module.exports = router;
