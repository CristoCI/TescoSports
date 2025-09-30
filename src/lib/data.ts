import type { Equipment, Rental, User } from './types';
// import { query } from './db';

// --- MOCK DATA ---
// NOTE: This is mock data for demonstration purposes.
// To connect to a real database, you would replace these arrays with database queries.

const equipment: Equipment[] = [
  {
    idEquipo: 'bball-01',
    nombre: 'Balón de Baloncesto',
    categoria: 'Baloncesto',
    cantidadTotal: 1,
    cantidadDisponible: 0,
    estado: 'Rented',
    descripcion: 'Balón oficial de la NBA, ideal para partidos en interiores y exteriores. Material de cuero compuesto para un agarre y control superiores.',
    foto: 'https://images.unsplash.com/photo-1496033604106-04799291ee86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxiYXNrZXRiYWxsJTIwY291cnR8ZW58MHx8fHwxNzU5MTAyNzM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    idEquipo: 'fball-01',
    nombre: 'Balón de Fútbol Americano',
    categoria: 'Fútbol Americano',
    cantidadTotal: 1,
    cantidadDisponible: 1,
    estado: 'Available',
    descripcion: 'Balón de tamaño reglamentario para fútbol americano, fabricado con cuero de alta calidad para un rendimiento duradero.',
    foto: 'https://images.unsplash.com/photo-1566577738928-c49fe1932e84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxmb290YmFsbCUyMGZpZWxkfGVufDB8fHx8MTc1OTA4NTc4NXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    idEquipo: 'vball-01',
    nombre: 'Balón de Voleibol',
    categoria: 'Voleibol',
    cantidadTotal: 1,
    cantidadDisponible: 1,
    estado: 'Available',
    descripcion: 'Balón de voleibol de playa oficial, suave al tacto y resistente al agua para partidos intensos en la arena.',
    foto: 'https://images.unsplash.com/photo-1742033993337-a4048922421e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHx2b2xsZXliYWxsJTIwYmVhY2h8ZW58MHx8fHwxNzU5MTYyMzEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    idEquipo: 'pp-01',
    nombre: 'Mesa de Ping Pong',
    categoria: 'Ping Pong',
    cantidadTotal: 1,
    cantidadDisponible: 1,
    estado: 'Available',
    descripcion: 'Mesa de ping pong plegable de tamaño completo, perfecta para torneos o para un partido casual con amigos. Incluye red.',
    foto: 'https://storage.googleapis.com/stabl-agent-testing/project-1478553944654921614/images/clvqv0a7g0002138h94a87s6o.png',
  },
  {
    idEquipo: 'soccer-01',
    nombre: 'Balón de Fútbol (Soccer)',
    categoria: 'Fútbol (Soccer)',
    cantidadTotal: 1,
    cantidadDisponible: 0,
    estado: 'Rented',
    descripcion: 'Balón de fútbol profesional, diseñado para un vuelo preciso y un control excelente en cualquier superficie.',
    foto: 'https://images.unsplash.com/photo-1551958214-2d5e23efa6a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBiYWxsfGVufDB8fHx8MTc1OTM2NTg0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

const users: User[] = [
  { uid: 'user-01', nombre: 'Juan', apellido: 'Pérez', email: 'juan.perez@university.edu', rol: 'Estudiante', matricula: 'S12345', fotoPerfil: '', salon: 'A-101', credencial: '', telefono: '', activo: true },
  { uid: 'user-02', nombre: 'Maria', apellido: 'García', email: 'maria.garcia@university.edu', rol: 'Estudiante', matricula: 'S67890', fotoPerfil: '', salon: 'B-203', credencial: '', telefono: '', activo: true  },
];

const rentalHistory: Rental[] = [
  {
    idRenta: 'rent-01',
    idEquipo: 'bball-01',
    idUsuario: 'user-01',
    fechaRenta: new Date('2024-05-10'),
    horaRenta: '14:00',
    fechaDevolucionProgramada: new Date('2024-05-17'),
    fechaDevolucionReal: null,
    estado: 'Alquilado',
    supervisor: 'supervisor-01',
    equipmentName: 'Balón de Baloncesto',
    studentName: 'Juan Pérez',
  },
  {
    idRenta: 'rent-02',
    idEquipo: 'soccer-01',
    idUsuario: 'user-02',
    fechaRenta: new Date('2024-05-12'),
    horaRenta: '10:30',
    fechaDevolucionProgramada: new Date('2024-05-19'),
    fechaDevolucionReal: new Date('2024-05-18'),
    estado: 'Devuelto',
    supervisor: 'supervisor-01',
    equipmentName: 'Balón de Fútbol (Soccer)',
    studentName: 'Maria García',
  },
];

// --- ASYNCHRONOUS DATA FETCHING FUNCTIONS ---

export async function getEquipmentData(): Promise<Equipment[]> {
  // const rows = await query('SELECT * FROM equipos', []) as Equipment[];
  // return rows;
  await new Promise(resolve => setTimeout(resolve, 50));
  return equipment;
}

export async function getEquipmentById(id: string): Promise<Equipment | null> {
  // const rows = await query('SELECT * FROM equipos WHERE idEquipo = ?', [id]) as Equipment[];
  // return rows.length > 0 ? rows[0] : null;
  await new Promise(resolve => setTimeout(resolve, 50));
  const item = equipment.find((e) => e.idEquipo === id);
  return item || null;
}

export async function getRentalHistory(): Promise<Rental[]> {
  /* const sql = `
    SELECT 
      r.idRenta, r.idEquipo, r.idUsuario, r.fechaRenta, r.horaRenta, 
      r.fechaDevolucionProgramada, r.fechaDevolucionReal, r.estado, r.supervisor,
      e.nombre as equipmentName,
      CONCAT(u.nombre, ' ', u.apellido) as studentName
    FROM rentas r
    JOIN equipos e ON r.idEquipo = e.idEquipo
    JOIN usuarios u ON r.idUsuario = u.uid
    ORDER BY r.fechaRenta DESC
  `;
  const rows = await query(sql, []) as Rental[];
  return rows;
  */
  await new Promise(resolve => setTimeout(resolve, 50));
  return rentalHistory;
}

export async function getUsers(): Promise<User[]> {
    // const rows = await query('SELECT * FROM usuarios', []) as User[];
    // return rows;
    await new Promise(resolve => setTimeout(resolve, 50));
    return users;
}
