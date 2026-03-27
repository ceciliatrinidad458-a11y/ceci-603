// Librerías
import dotenv from "dotenv";

// Cargar variables de entorno
dotenv.config();

// Configuración del servidor
export default {
  NODE_ENV: process.env.NODE_ENV || "development",
  HOST: process.env.HOST || "localhost",
  PORT: process.env.PORT || 9090,
};