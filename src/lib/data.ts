import type { Equipment, Rental, User } from './types';
import { query } from './db';

// --- DATABASE FUNCTIONS ---

export async function getEquipmentData(): Promise<Equipment[]> {
  const result = (await query('SELECT * FROM equipos', [])) as any[];
  return result.map(e => ({
    ...e,
    idEquipo: String(e.idEquipo) // Asegurarse que el ID es un string
  }));
}

export async function getEquipmentById(id: string): Promise<Equipment | null> {
  const result = (await query('SELECT * FROM equipos WHERE idEquipo = ?', [id])) as any[];
  if (result.length === 0) {
    return null;
  }
  return {
    ...result[0],
    idEquipo: String(result[0].idEquipo)
  };
}

export async function getRentalHistory(): Promise<Rental[]> {
    const sql = `
        SELECT 
            r.*, 
            e.nombre as equipmentName,
            CONCAT(u.nombre, ' ', u.apellido) as studentName
        FROM rentas r
        JOIN equipos e ON r.idEquipo = e.idEquipo
        JOIN usuarios u ON r.idUsuario = u.uid
        ORDER BY r.fechaRenta DESC
    `;
    const results = (await query(sql, [])) as any[];
    return results;
}

export async function getUsers(): Promise<User[]> {
    const results = (await query('SELECT * FROM usuarios', [])) as any[];
    return results;
}
