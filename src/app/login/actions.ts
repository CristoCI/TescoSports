'use server';

import { query } from '@/lib/db';
import { z } from 'zod';

const LoginSchema = z.object({
  email: z.string().email({ message: 'Por favor, introduce un correo electrónico válido.' }),
  password: z.string().min(1, { message: 'La contraseña no puede estar vacía.' }),
});

type LoginState = {
  success: boolean;
  message: string;
  user?: {
    email: string;
    name: string;
  };
};

export async function loginAction(
  prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const validatedFields = LoginSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    const firstError = validatedFields.error.errors[0]?.message || 'Datos inválidos.';
    return { success: false, message: firstError };
  }

  const { email, password } = validatedFields.data;

  try {
    const users = (await query('SELECT email, nombre, uid FROM usuarios WHERE email = ?', [
      email,
    ])) as any[];

    if (users.length === 0) {
      return { success: false, message: 'El correo electrónico no está registrado.' };
    }

    const user = users[0];

    // La contraseña es el UID del usuario
    if (password !== user.uid) {
      return { success: false, message: 'La contraseña es incorrecta.' };
    }

    return {
      success: true,
      message: 'Inicio de sesión exitoso.',
      user: {
        email: user.email,
        name: user.nombre,
      },
    };
  } catch (error: any) {
    console.error('Error de base de datos durante el login:', {
        name: error?.name,
        code: error?.code,
        errno: error?.errno,
        sqlState: error?.sqlState,
        sqlMessage: error?.sqlMessage,
        message: error?.message,
    });
    
    if (error.code === 'ECONNREFUSED') {
      return { success: false, message: 'Error de conexión: No se pudo conectar a la base de datos.' };
    }
    
    return { success: false, message: `Error del servidor: ${error.message}` };
  }
}
