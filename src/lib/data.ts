import type { Equipment, Rental } from './types';

export const equipmentData: Equipment[] = [
  {
    id: 'bball-01',
    name: 'Baloncesto',
    description: 'Balón de baloncesto de tamaño y peso oficial, apto para pistas interiores y exteriores. Ideal para prácticas o partidos de competición.',
    rules: ['Debe ser devuelto al final del día.', 'Para uso exclusivo en las pistas del campus.', 'Informar de cualquier daño al devolverlo.'],
    status: 'Available',
    category: 'Deportes de Pelota',
    imageId: '1',
  },
  {
    id: 'fball-01',
    name: 'Fútbol Americano',
    description: 'Balón de fútbol americano de tamaño reglamentario. Perfecto para un partido de lanzamiento o un partido completo.',
    rules: ['Debe ser devuelto al final del día.', 'Para uso exclusivo en los campos del campus.'],
    status: 'Rented',
    category: 'Deportes de Campo',
    imageId: '2',
  },
  {
    id: 'vball-01',
    name: 'Voleibol',
    description: 'Balón de voleibol de tacto suave para jugar en la playa o en interiores. Ligero y fácil de manejar.',
    rules: ['Debe ser devuelto al final del día.', 'Limpiar la arena antes de devolverlo.'],
    status: 'Available',
    category: 'Deportes de Pelota',
    imageId: '3',
  },
  {
    id: 'traket-01',
    name: 'Raqueta de Tenis',
    description: 'Una raqueta de tenis equilibrada para jugadores de todos los niveles. Viene con una funda protectora.',
    rules: ['Las pelotas de tenis se alquilan por separado.', 'Informar inmediatamente de cualquier cuerda rota.'],
    status: 'Available',
    category: 'Deportes de Raqueta',
    imageId: '4',
  },
  {
    id: 'frisbee-01',
    name: 'Ultimate Frisbee',
    description: 'Disco oficial de ultimate de 175g. Características de vuelo estables para lanzamientos largos.',
    rules: ['Comprobar si hay grietas o daños antes de usarlo.'],
    status: 'Rented',
    category: 'Deportes de Campo',
    imageId: '5',
  },
  {
    id: 'yoga-01',
    name: 'Esterilla de Yoga',
    description: 'Esterilla de yoga gruesa y antideslizante para mayor comodidad y estabilidad. Incluye una correa de transporte.',
    rules: ['Limpiar con el desinfectante proporcionado después de su uso.', 'Enrollar y asegurar con la correa para su devolución.'],
    status: 'Available',
    category: 'Fitness',
    imageId: '6',
  },
];

export const rentalHistoryData: Rental[] = [
  { id: 'r-001', equipmentId: 'fball-01', equipmentName: 'Fútbol Americano', studentName: 'Alex Johnson', rentalDate: new Date('2024-05-10'), returnDate: new Date('2024-05-10') },
  { id: 'r-002', equipmentId: 'traket-01', equipmentName: 'Raqueta de Tenis', studentName: 'Maria Garcia', rentalDate: new Date('2024-05-09'), returnDate: new Date('2024-05-09') },
  { id: 'r-003', equipmentId: 'bball-01', equipmentName: 'Baloncesto', studentName: 'Sam Lee', rentalDate: new Date('2024-05-09'), returnDate: new Date('2024-05-10') },
  { id: 'r-004', equipmentId: 'frisbee-01', equipmentName: 'Ultimate Frisbee', studentName: 'Chloe Davis', rentalDate: new Date('2024-05-08'), returnDate: new Date('2024-05-08') },
  { id: 'r-005', equipmentId: 'vball-01', equipmentName: 'Voleibol', studentName: 'Ben Carter', rentalDate: new Date('2024-05-07'), returnDate: new Date('2024-05-07') },
];
