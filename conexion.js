// conexion.js
const sql = require("mssql");
require("dotenv").config();

const configuracion = {
  user: process.env.USUARIO_BD,
  password: process.env.CLAVE_BD,
  server: process.env.SERVIDOR_BD,
  database: process.env.BASE_DATOS,
  port: parseInt(process.env.PUERTO_BD || "1433", 10),
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

let conexion = null;

function obtenerConexion() {
  if (!conexion) {
    conexion = new sql.ConnectionPool(configuracion)
      .connect()
      .then((pool) => {
        console.log("Conectado a SQL Server");
        return pool;
      })
      .catch((err) => {
        console.error("Error en la conexión:", err);
        throw err;
      });
  }
  return conexion;
}

module.exports = { sql, obtenerConexion };
