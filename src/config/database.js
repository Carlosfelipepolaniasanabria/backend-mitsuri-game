import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

/*
  SOLID - Responsabilidad Única:
  Este archivo solo configura y exporta la conexión a MySQL.
  No contiene lógica de usuarios, juegos, rutas ni controladores.
*/

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export async function testDatabaseConnection() {
  const connection = await pool.getConnection();

  try {
    await connection.ping();
    console.log("Conexión a MySQL exitosa");
  } finally {
    connection.release();
  }
}