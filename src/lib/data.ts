import type { Equipment, Rental, User } from './types';
import { PlaceHolderImages } from './placeholder-images';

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
    foto: PlaceHolderImages.find(p => p.id === '1')?.imageUrl || '',
  },
  {
    idEquipo: 'fball-01',
    nombre: 'Balón de Fútbol Americano',
    categoria: 'Fútbol Americano',
    cantidadTotal: 1,
    cantidadDisponible: 1,
    estado: 'Available',
    descripcion: 'Balón de tamaño reglamentario para fútbol americano, fabricado con cuero de alta calidad para un rendimiento duradero.',
    foto: PlaceHolderImages.find(p => p.id === '2')?.imageUrl || '',
  },
  {
    idEquipo: 'vball-01',
    nombre: 'Balón de Voleibol',
    categoria: 'Voleibol',
    cantidadTotal: 1,
    cantidadDisponible: 1,
    estado: 'Available',
    descripcion: 'Balón de voleibol de playa oficial, suave al tacto y resistente al agua para partidos intensos en la arena.',
    foto: PlaceHolderImages.find(p => p.id === '3')?.imageUrl || '',
  },
  {
    idEquipo: 'pp-01',
    nombre: 'Mesa de Ping Pong',
    categoria: 'Ping Pong',
    cantidadTotal: 1,
    cantidadDisponible: 1,
    estado: 'Available',
    descripcion: 'Mesa de ping pong plegable de tamaño completo, perfecta para torneos o para un partido casual con amigos. Incluye red.',
    foto: PlaceHolderImages.find(p => p.id === '24')?.imageUrl || '',
  },
  {
    idEquipo: 'soccer-01',
    nombre: 'Balón de Fútbol (Soccer)',
    categoria: 'Fútbol (Soccer)',
    cantidadTotal: 1,
    cantidadDisponible: 0,
    estado: 'Rented',
    descripcion: 'Balón de fútbol profesional, diseñado para un vuelo preciso y un control excelente en cualquier superficie.',
    foto: PlaceHolderImages.find(p => p.id === '31')?.imageUrl || '',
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
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 50));
  return equipment;
}

export async function getEquipmentById(id: string): Promise<Equipment | null> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 50));
  const item = equipment.find((e) => e.idEquipo === id);
  return item || null;
}

export async function getRentalHistory(): Promise<Rental[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 50));
  return rentalHistory;
}

export async function getUsers(): Promise<User[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 50));
    return users;
}
