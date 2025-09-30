import mysql from 'mysql2/promise';
import 'dotenv/config';

// --- DATABASE CONNECTION ---
// La conexión a la base de datos está habilitada.
// Las credenciales se leen desde el archivo .env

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

// Healthcheck opcional al arrancar
(async () => {
  try {
    // No realizar el healthcheck aquí para evitar problemas en el arranque
    // La conexión se verificará con la primera consulta real.
  } catch (e) {
    // El error ya se imprime en la función query, así que no es necesario volver a imprimirlo aquí.
  }
})();

export default pool;
