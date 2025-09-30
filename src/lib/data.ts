import type { Equipment, Rental, User } from './types';
import { PlaceHolderImages } from './placeholder-images';

// --- MOCK DATA ---
const equipmentData: Equipment[] = [
  { idEquipo: 'bask-01', nombre: 'Balón de Baloncesto', categoria: 'Baloncesto', cantidadTotal: 20, cantidadDisponible: 15, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '1')!.imageUrl, descripcion: 'Balón de tamaño y peso oficial para partidos de baloncesto.' },
  { idEquipo: 'bask-02', nombre: 'Aro de Baloncesto Portátil', categoria: 'Baloncesto', cantidadTotal: 2, cantidadDisponible: 1, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '19')!.imageUrl, descripcion: 'Aro de altura ajustable para entrenamiento y partidos casuales.' },
  { idEquipo: 'bask-03', nombre: 'Conos de Entrenamiento (Set de 12)', categoria: 'Baloncesto', cantidadTotal: 5, cantidadDisponible: 5, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '20')!.imageUrl, descripcion: 'Set de 12 conos de plástico para ejercicios de agilidad y entrenamiento.' },
  { idEquipo: 'bask-04', nombre: 'Cronómetro Deportivo', categoria: 'Baloncesto', cantidadTotal: 3, cantidadDisponible: 2, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '21')!
.imageUrl, descripcion: 'Cronómetro digital para medir tiempos de entrenamiento y partidos.' },
  { idEquipo: 'bask-05', nombre: 'Escalera de Agilidad', categoria: 'Baloncesto', cantidadTotal: 2, cantidadDisponible: 2, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '22')!.imageUrl, descripcion: 'Escalera para ejercicios de coordinación y velocidad.' },
  { idEquipo: 'bask-06', nombre: 'Silbato de Árbitro', categoria: 'Baloncesto', cantidadTotal: 4, cantidadDisponible: 4, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '23')!.imageUrl, descripcion: 'Silbato de metal con cordón para árbitros y entrenadores.' },
  { idEquipo: 'futa-01', nombre: 'Casco de Fútbol Americano', categoria: 'Fútbol Americano', cantidadTotal: 15, cantidadDisponible: 10, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '8')!.imageUrl, descripcion: 'Casco protector reglamentario para jugadores de fútbol americano.' },
  { idEquipo: 'futa-02', nombre: 'Hombreras de Fútbol Americano', categoria: 'Fútbol Americano', cantidadTotal: 15, cantidadDisponible: 12, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '9')!.imageUrl, descripcion: 'Hombreras protectoras para jugadores, varios tamaños disponibles.' },
  { idEquipo: 'futa-03', nombre: 'Dummy de Tackleo', categoria: 'Fútbol Americano', cantidadTotal: 3, cantidadDisponible: 3, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '10')!.imageUrl, descripcion: 'Dummy de entrenamiento para practicar tackleos de forma segura.' },
  { idEquipo: 'futa-04', nombre: 'Conos de Entrenamiento (Set de 20)', categoria: 'Fútbol Americano', cantidadTotal: 8, cantidadDisponible: 8, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '11')!.imageUrl, descripcion: 'Set de conos para ejercicios de agilidad y posicionamiento.' },
  { idEquipo: 'futa-05', nombre: 'Cinturones de Flag Football (Set de 10)', categoria: 'Fútbol Americano', cantidadTotal: 5, cantidadDisponible: 5, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '12')!.imageUrl, descripcion: 'Set de cinturones con banderas para partidos de flag football.' },
  { idEquipo: 'futa-06', nombre: 'Equipo de Árbitro', categoria: 'Fútbol Americano', cantidadTotal: 2, cantidadDisponible: 2, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '13')!.imageUrl, descripcion: 'Incluye silbato, pañuelo de penalización y cronómetro.' },
  { idEquipo: 'vole-01', nombre: 'Balón de Voleibol', categoria: 'Voleibol', cantidadTotal: 25, cantidadDisponible: 20, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '3')!.imageUrl, descripcion: 'Balón de voleibol de cuero sintético, ideal para interiores.' },
  { idEquipo: 'vole-02', nombre: 'Red de Voleibol Profesional', categoria: 'Voleibol', cantidadTotal: 4, cantidadDisponible: 3, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '14')!.imageUrl, descripcion: 'Red de tamaño oficial con postes de acero ajustables.' },
  { idEquipo: 'vole-03', nombre: 'Rodilleras (Par)', categoria: 'Voleibol', cantidadTotal: 30, cantidadDisponible: 30, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '15')!.imageUrl, descripcion: 'Par de rodilleras acolchadas para protección durante el juego.' },
  { idEquipo: 'vole-04', nombre: 'Máquina Lanza Balones', categoria: 'Voleibol', cantidadTotal: 1, cantidadDisponible: 1, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '16')!.imageUrl, descripcion: 'Máquina automática para practicar recepción y defensa.' },
  { idEquipo: 'vole-05', nombre: 'Marcador Digital', categoria: 'Voleibol', cantidadTotal: 2, cantidadDisponible: 2, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '17')!.imageUrl, descripcion: 'Marcador electrónico portátil para llevar la puntuación.' },
  { idEquipo: 'vole-06', nombre: 'Líneas de Cancha Portátiles', categoria: 'Voleibol', cantidadTotal: 3, cantidadDisponible: 3, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '18')!.imageUrl, descripcion: 'Set de líneas para delimitar una cancha de voleibol en cualquier superficie.' },
  { idEquipo: 'ping-01', nombre: 'Mesa de Ping-Pong', categoria: 'Ping Pong', cantidadTotal: 3, cantidadDisponible: 2, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '24')!.imageUrl, descripcion: 'Mesa de ping-pong plegable de tamaño reglamentario.' },
  { idEquipo: 'ping-02', nombre: 'Raqueta de Ping-Pong (Par)', categoria: 'Ping Pong', cantidadTotal: 10, cantidadDisponible: 8, estado: 'Rented', foto: PlaceHolderImages.find(p => p.id === '25')!.imageUrl, descripcion: 'Set de dos raquetas de ping-pong de nivel intermedio.' },
  { idEquipo: 'ping-03', nombre: 'Pelotas de Ping-Pong (Caja de 12)', categoria: 'Ping Pong', cantidadTotal: 15, cantidadDisponible: 15, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '26')!.imageUrl, descripcion: 'Caja con 12 pelotas de 3 estrellas para competencia.' },
  { idEquipo: 'ping-04', nombre: 'Red y Postes para Ping-Pong', categoria: 'Ping Pong', cantidadTotal: 5, cantidadDisponible: 5, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '27')!.imageUrl, descripcion: 'Set de red y postes de fácil instalación.' },
  { idEquipo: 'ping-05', nombre: 'Robot Lanza Pelotas', categoria: 'Ping Pong', cantidadTotal: 1, cantidadDisponible: 0, estado: 'In-Repair', foto: PlaceHolderImages.find(p => p.id === '28')!.imageUrl, descripcion: 'Robot para entrenamiento individual con diferentes modos de lanzamiento.' },
  { idEquipo: 'ping-06', nombre: 'Marcador Manual', categoria: 'Ping Pong', cantidadTotal: 4, cantidadDisponible: 4, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '29')!.imageUrl, descripcion: 'Marcador de mesa para llevar la puntuación en partidos.' },
  { idEquipo: 'ping-07', nombre: 'Vallas Protectoras (Set de 4)', categoria: 'Ping Pong', cantidadTotal: 2, cantidadDisponible: 2, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '30')!.imageUrl, descripcion: 'Vallas para rodear el área de juego y evitar que las pelotas se dispersen.' },
  { idEquipo: 'futb-01', nombre: 'Balón de Fútbol (Soccer)', categoria: 'Fútbol (Soccer)', cantidadTotal: 30, cantidadDisponible: 25, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '31')!.imageUrl, descripcion: 'Balón de fútbol #5, ideal para entrenamiento y partidos.' },
  { idEquipo: 'futb-02', nombre: 'Portería de Fútbol Portátil (Par)', categoria: 'Fútbol (Soccer)', cantidadTotal: 5, cantidadDisponible: 4, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '32')!.imageUrl, descripcion: 'Par de porterías de fútbol de tamaño mediano, fáciles de armar.' },
  { idEquipo: 'futb-03', nombre: 'Red para Portería (Par)', categoria: 'Fútbol (Soccer)', cantidadTotal: 6, cantidadDisponible: 6, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '33')!.imageUrl, descripcion: 'Redes de repuesto para porterías de tamaño estándar.' },
  { idEquipo: 'futb-04', nombre: 'Espinilleras (Par)', categoria: 'Fútbol (Soccer)', cantidadTotal: 40, cantidadDisponible: 35, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '34')!.imageUrl, descripcion: 'Espinilleras protectoras de varios tamaños para jugadores.' },
  { idEquipo: 'futb-05', nombre: 'Conos y Platos de Entrenamiento', categoria: 'Fútbol (Soccer)', cantidadTotal: 10, cantidadDisponible: 10, estado: 'Available', foto: PlaceHolderImages.find(p => p.id === '35')!.imageUrl, descripcion: 'Set de conos y platos para ejercicios de agilidad y técnica.' },
];

const rentalHistoryData: Rental[] = [
    { idRenta: 'renta-001', idEquipo: 'bask-01', idUsuario: 'user-001', studentName: 'Ana García', equipmentName: 'Balón de Baloncesto', fechaRenta: new Date('2024-05-01'), horaRenta: '10:00', fechaDevolucionProgramada: new Date('2024-05-03'), fechaDevolucionReal: new Date('2024-05-03'), estado: 'Devuelto', supervisor: 'sup-01' },
    { idRenta: 'renta-002', idEquipo: 'ping-02', idUsuario: 'user-002', studentName: 'Carlos Martínez', equipmentName: 'Raqueta de Ping-Pong (Par)', fechaRenta: new Date('2024-05-02'), horaRenta: '14:30', fechaDevolucionProgramada: new Date('2024-05-04'), fechaDevolucionReal: null, estado: 'Alquilado', supervisor: 'sup-02' },
    { idRenta: 'renta-003', idEquipo: 'futa-01', idUsuario: 'user-003', studentName: 'Sofía Rodríguez', equipmentName: 'Casco de Fútbol Americano', fechaRenta: new Date('2024-05-03'), horaRenta: '09:00', fechaDevolucionProgramada: new Date('2024-05-05'), fechaDevolucionReal: new Date('2024-05-04'), estado: 'Devuelto', supervisor: 'sup-01' },
    { idRenta: 'renta-004', idEquipo: 'vole-01', idUsuario: 'user-004', studentName: 'Luis Hernández', equipmentName: 'Balón de Voleibol', fechaRenta: new Date('2024-05-04'), horaRenta: '11:00', fechaDevolucionProgramada: new Date('2024-05-06'), fechaDevolucionReal: null, estado: 'Alquilado', supervisor: 'sup-02' },
    { idRenta: 'renta-005', idEquipo: 'futb-01', idUsuario: 'user-001', studentName: 'Ana García', equipmentName: 'Balón de Fútbol (Soccer)', fechaRenta: new Date('2024-05-05'), horaRenta: '16:00', fechaDevolucionProgramada: new Date('2024-05-07'), fechaDevolucionReal: null, estado: 'Alquilado', supervisor: 'sup-01' },
];

const userData: User[] = [
    { uid: 'user-001', rol: 'Estudiante', matricula: 'A01234567', nombre: 'Ana', apellido: 'García', fotoPerfil: '', salon: 'A201', credencial: '', email: 'ana.garcia@example.com', telefono: '555-1234', activo: true },
    { uid: 'user-002', rol: 'Estudiante', matricula: 'A01234568', nombre: 'Carlos', apellido: 'Martínez', fotoPerfil: '', salon: 'B305', credencial: '', email: 'carlos.martinez@example.com', telefono: '555-5678', activo: true },
    { uid: 'user-003', rol: 'Estudiante', matricula: 'A01234569', nombre: 'Sofía', apellido: 'Rodríguez', fotoPerfil: '', salon: 'C110', credencial: '', email: 'sofia.rodriguez@example.com', telefono: '555-9012', activo: true },
];


// --- DATABASE FUNCTIONS (MOCKED) ---

export async function getEquipmentData(): Promise<Equipment[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 50));
  return equipmentData;
}

export async function getEquipmentById(id: string): Promise<Equipment | null> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 50));
  const equipment = equipmentData.find(e => e.idEquipo === id) || null;
  return equipment;
}

export async function getRentalHistory(): Promise<Rental[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 50));
  return rentalHistoryData;
}

export async function getUsers(): Promise<User[]> {
    // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 50));
  return userData;
}

// --- REAL DATABASE FUNCTIONS (COMMENTED OUT) ---
/*
import { query } from './db';

export async function getEquipmentData(): Promise<Equipment[]> {
  const result = (await query('SELECT * FROM equipos', [])) as any[];
  return result.map(e => ({
    ...e,
    idEquipo: String(e.idEquipo)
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
*/
