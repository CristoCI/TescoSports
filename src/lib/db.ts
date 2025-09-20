import mysql from 'mysql2/promise';
import 'dotenv/config';

// Crear el pool de conexiones
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Función para ejecutar consultas
export async function query(sql: string, params: any[]) {
  const [results] = await pool.execute(sql, params);
  return results;
}

export default pool;
