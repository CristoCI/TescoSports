import mysql from 'mysql2/promise';

// --- DATABASE CONNECTION (DISABLED FOR DEMO) ---

// La conexión a la base de datos está deshabilitada en este modo de demostración.
// Para habilitarla, descomenta este bloque y asegúrate de que las variables de
// entorno en `.env` sean correctas.

/*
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

// Healthcheck opcional al arrancar
(async () => {
  try {
    await query('SELECT 1 as ok', []);
    console.log('Conexión a la base de datos exitosa.');
  } catch (e) {
    // El error ya se imprime en la función query, así que no es necesario volver a imprimirlo aquí.
  }
})();

export default pool;
*/

// Función de consulta simulada para modo de demostración
export async function query(sql: string, params: any[]) {
  console.warn('La consulta a la base de datos está deshabilitada en el modo de demostración.');
  console.log('SQL:', sql);
  console.log('Params:', params);
  return Promise.resolve([]);
}
