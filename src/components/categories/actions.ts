'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const CategorySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres.'),
});

export type FormState = {
    message: string;
    errors?: Record<string, string[] | undefined>;
    success: boolean;
};

export async function upsertCategory(prevState: FormState, formData: FormData): Promise<FormState> {
  const rawData = {
    id: formData.get('id'),
    name: formData.get('name'),
  };
  
  const validatedFields = CategorySchema.safeParse(rawData);

  if (!validatedFields.success) {
    console.log(validatedFields.error.flatten().fieldErrors);
    return {
      message: 'Error de validación. Por favor, revisa los campos.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  const { id, name } = validatedFields.data;

  try {
    if (id) {
      console.log('Updating category:', id, name);
      // Lógica de actualización en la base de datos
      // await query('UPDATE categorias SET nombre = ? WHERE id = ?', [name, id]);
    } else {
      const newId = name.toLowerCase().replace(/\s/g, '-');
      console.log('Adding new category:', newId, name);
      // Lógica de creación en la base de datos
      // await query('INSERT INTO categorias (id, nombre) VALUES (?, ?)', [newId, name]);
    }

    revalidatePath('/');
    return {
        message: `La categoría "${name}" ha sido ${id ? 'actualizada' : 'creada'} exitosamente.`,
        success: true,
    };
  } catch (error) {
    console.error(error);
    return {
        message: 'Error en la base de datos. No se pudo guardar la categoría.',
        success: false,
    };
  }
}

export async function deleteCategory(id: string) {
    try {
        console.log('Deleting category:', id);
        // Lógica para eliminar la categoría y su equipo asociado en la BD
        // await query('DELETE FROM equipos WHERE categoria_id = ?', [id]);
        // await query('DELETE FROM categorias WHERE id = ?', [id]);
        
        revalidatePath('/');
        return {
            message: `Categoría ${id} eliminada.`,
            success: true
        };
    } catch (error) {
        console.error(error);
        return {
            message: 'Error en la base de datos. No se pudo eliminar la categoría.',
            success: false
        };
    }
}
