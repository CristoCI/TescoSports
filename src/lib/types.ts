export type EquipmentStatus = 'Available' | 'Rented' | 'In-Repair';

export interface Equipment {
  idEquipo: string;
  nombre: string;
  categoria: string;
  cantidadTotal: number;
  cantidadDisponible: number;
  estado: EquipmentStatus;
  descripcion: string;
  foto: string; // URL de la imagen
}

export interface User {
    uid: string;
    rol: string;
    matricula: string;
    nombre: string;
    apellido: string;
    fotoPerfil: string;
    salon: string;
    credencial: string;
    email: string;
    telefono: string;
    activo: boolean;
}

export interface Rental {
  idRenta: string;
  idEquipo: string;
  idUsuario: string;
  fechaRenta: Date;
  horaRenta: string;
  fechaDevolucionProgramada: Date;
  fechaDevolucionReal: Date | null;
  estado: string;
  supervisor: string;
  // Propiedades unidas (joined)
  equipmentName?: string;
  studentName?: string;
}

export type Category = {
    id: string;
    name: string;
    equipmentCount: number;
    image: string;
}
