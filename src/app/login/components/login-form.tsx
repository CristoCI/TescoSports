'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { LogIn, LoaderCircle } from 'lucide-react';
import { useEffect, useActionState } from 'react';
import { Logo } from '@/components/logo';
import { useFormStatus } from 'react-dom';
import { loginAction } from '../actions';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  success: false,
  message: '',
};

function SubmitButton() {
    const { pending } = useFormStatus();
  
    return (
      <Button type="submit" className="w-full" size="lg" disabled={pending}>
        {pending ? (
          <>
            <LoaderCircle className="mr-2 animate-spin" />
            Iniciando Sesión...
          </>
        ) : (
          <>
            <LogIn className="mr-2" />
            Iniciar Sesión
          </>
        )}
      </Button>
    );
  }

export function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const [state, formAction] = useActionState(loginAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success && state.user) {
      toast({
        title: '¡Éxito!',
        description: state.message,
      });
      login(state.user);
      router.push('/');
    }
    if (!state.success && state.message) {
      toast({
        variant: 'destructive',
        title: 'Error de Inicio de Sesión',
        description: state.message,
      });
    }
  }, [state, login, router, toast]);

  return (
    <Card>
      <CardHeader className="items-center">
        <Logo />
        <CardTitle className="pt-4">Bienvenido de Nuevo</CardTitle>
        <CardDescription>Introduce tus credenciales para iniciar sesión.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Correo Electrónico</Label>
            <Input 
              id="email" 
              name="email"
              type="email" 
              placeholder="estudiante@universidad.edu" 
              required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <Input 
              id="password" 
              name="password"
              type="password" 
              placeholder="••••••••" 
              required 
            />
          </div>
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
