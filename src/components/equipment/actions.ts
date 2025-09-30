'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import type { EquipmentStatus } from '@/lib/types';

const STATUS_OPTIONS: [EquipmentStatus, ...EquipmentStatus[]] = ['Available', 'Rented', 'In-Repair'];

const EquipmentSchema = z.object({
  idEquipo: z.string().optional(),
  nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres.'),
  descripcion: z.string().min(10, 'La descripción debe tener al menos 10 caracteres.'),
  categoria: z.string().min(1, 'La categoría es requerida.'),
  cantidadTotal: z.coerce.number().int().min(0, 'La cantidad total debe ser un número positivo.'),
  cantidadDisponible: z.coerce.number().int().min(0, 'La cantidad disponible debe ser un número positivo.'),
  estado: z.enum(STATUS_OPTIONS, {
    errorMap: () => ({ message: "Por favor, selecciona un estado válido." }),
  }),
  foto: z.string().url('La URL de la foto no es válida.').optional().or(z.literal('')),
});

export type FormState = {
    message: string;
    errors?: Record<string, string[] | undefined>;
    success: boolean;
};

export async function upsertEquipment(prevState: FormState, formData: FormData): Promise<FormState> {
    
  const rawData = Object.fromEntries(formData.entries());
  const validatedFields = EquipmentSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      message: 'Error de validación. Por favor, revisa los campos.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  const { idEquipo, nombre, categoria } = validatedFields.data;

  try {
    if (idEquipo) {
      console.log('Updating equipment:', validatedFields.data);
      // Lógica de actualización en la base de datos
      // await query('UPDATE equipos SET ... WHERE idEquipo = ?', [..., idEquipo]);
    } else {
      const newId = `${nombre.toLowerCase().replace(/\s/g, '-')}-${Math.random().toString(36).substring(2, 7)}`;
      console.log('Adding new equipment:', { ...validatedFields.data, idEquipo: newId });
      // Lógica de creación en la base de datos
      // await query('INSERT INTO equipos (...) VALUES (...)', [...]);
    }

    revalidatePath('/');
    revalidatePath(`/category/${categoria.toLowerCase().replace(/\s/g, '-')}`);
    return {
        message: `El equipo "${nombre}" ha sido ${idEquipo ? 'actualizado' : 'creado'} exitosamente.`,
        success: true,
    };
  } catch (error) {
    console.error(error);
    return {
        message: 'Error en la base de datos. No se pudo guardar el equipo.',
        success: false,
    };
  }
}

export async function deleteEquipment(id: string) {
    try {
        console.log('Deleting equipment:', id);
        // Lógica para eliminar el equipo en la BD
        // await query('DELETE FROM equipos WHERE idEquipo = ?', [id]);
        
        revalidatePath('/');
        // Idealmente, también necesitarías el slug de la categoría para invalidar esa ruta específica.
        // Por ahora, revalidar la raíz es suficiente para la demo.
        return {
            message: `Equipo ${id} eliminado.`,
            success: true
        };
    } catch (error) {
        console.error(error);
        return {
            message: 'Error en la base de datos. No se pudo eliminar el equipo.',
            success: false
        };
    }
}
