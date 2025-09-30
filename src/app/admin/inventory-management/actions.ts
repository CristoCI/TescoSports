'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { getEquipmentById } from '@/lib/data';

const EquipmentSchema = z.object({
  idEquipo: z.string().optional(),
  nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres.'),
  categoria: z.string().min(3, 'La categoría debe tener al menos 3 caracteres.'),
  descripcion: z.string().min(10, 'La descripción debe tener al menos 10 caracteres.'),
  cantidadTotal: z.coerce.number().int().min(0, 'La cantidad total no puede ser negativa.'),
  cantidadDisponible: z.coerce.number().int().min(0, 'La cantidad disponible no puede ser negativa.'),
  estado: z.enum(['Available', 'Rented', 'In-Repair']),
});

export type FormState = {
    message: string;
    errors?: Record<string, string[] | undefined>;
    success: boolean;
};

// --- CRUD ACTIONS ---

export async function upsertEquipment(prevState: FormState, formData: FormData): Promise<FormState> {
  const rawData = Object.fromEntries(formData.entries());
  
  const validatedFields = EquipmentSchema.safeParse(rawData);

  if (!validatedFields.success) {
    console.log(validatedFields.error.flatten().fieldErrors);
    return {
      message: 'Error de validación. Por favor, revisa los campos.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  const { idEquipo, ...data } = validatedFields.data;

  try {
    if (idEquipo) {
      // --- Lógica de Actualización (UPDATE) ---
      console.log('Updating equipment:', idEquipo, data);
      // Aquí iría la lógica para llamar a la base de datos
      // await query('UPDATE equipos SET ... WHERE idEquipo = ?', [..., idEquipo]);
    } else {
      // --- Lógica de Creación (CREATE) ---
      const newId = `eq-${Date.now()}`; // Generar un ID temporal
      console.log('Adding new equipment:', newId, data);
      // Aquí iría la lógica para llamar a la base de datos
      // await query('INSERT INTO equipos (...) VALUES (...)', [...]);
    }

    revalidatePath('/admin/inventory-management');
    return {
        message: `El equipo "${data.nombre}" ha sido ${idEquipo ? 'actualizado' : 'creado'} exitosamente.`,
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

export async function deleteEquipment(idEquipo: string) {
    try {
        console.log('Deleting equipment:', idEquipo);
        // Aquí iría la lógica para llamar a la base de datos
        // await query('DELETE FROM equipos WHERE idEquipo = ?', [idEquipo]);
        
        revalidatePath('/admin/inventory-management');
        return {
            message: `Equipo ${idEquipo} eliminado.`,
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
