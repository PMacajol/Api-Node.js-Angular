// servidor.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
const productosRouter = require("./routes/productos");
app.use("/api/productos", productosRouter);

// Ruta de prueba
app.get("/api/salud", (req, res) => res.json({ estado: "OK" }));

const puerto = process.env.PUERTO || 3000;
app.listen(puerto, () => {
  console.log(`Servidor en ejecución en http://localhost:${puerto}`);
});
