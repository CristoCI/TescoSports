// --- DATABASE CONNECTION DISABLED ---
// The application is currently in "demo mode" and uses mock data from /src/lib/data.ts.
// To connect to a real MySQL database, you would:
// 1. Fill in your database credentials in the .env file.
// 2. Uncomment the code below.
// 3. Update the functions in /src/lib/data.ts to perform real database queries.

/*
import mysql from 'mysql2/promise';
import 'dotenv/config';

declare global {
  var __dbPool: mysql.Pool | undefined;
}

const pool =
  global.__dbPool ??
  (global.__dbPool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  }));

export async function query(sql: string, params: any[]) {
  try {
    const [results] = await pool.execute(sql, params);
    return results;
  } catch (err) {
    const e = err as any;

    if (e.code === 'ECONNREFUSED') {
      console.error(
        'Error de conexión a la base de datos: La conexión fue rechazada. Asegúrate de que la base de datos esté en funcionamiento y que las credenciales en el archivo .env sean correctas.'
      );
    } else {
      console.error('Error en la consulta a la base de datos:', {
        code: e?.code,
        errno: e?.errno,
        sqlState: e?.sqlState,
        sqlMessage: e?.sqlMessage,
        sql: e?.sql,
      });
    }
    throw e;
  }
}

export default pool;
*/

// Dummy query function for demo mode
export async function query(sql: string, params: any[]) {
  console.log("DEMO MODE: Running query (no-op):", sql, params);
  return [];
}
