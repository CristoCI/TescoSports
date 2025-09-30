'use client';

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { upsertCategory } from './actions';
import { useActionState, useEffect, useRef, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { LoaderCircle } from 'lucide-react';

const initialState = {
  message: '',
  errors: undefined,
  success: false,
};

function SubmitButton() {
    const [pending, setPending] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

     useEffect(() => {
        const form = formRef.current;
        if (!form) return;

        const handleSubmission = (event: Event) => {
            // A simple way to check form validity before setting pending state
            if (form.checkValidity()) {
                setPending(true);
            }
        };

        form.addEventListener('submit', handleSubmission);

        return () => {
            form.removeEventListener('submit', handleSubmission);
        };
    }, []);
    
    return (
      <Button type="submit" disabled={pending} ref={ (btn) => {
        // @ts-ignore
        if(btn) formRef.current = btn.form;
      }}>
        {pending && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
        Guardar
      </Button>
    );
}

export function UpsertCategorySheet({
  children,
  category,
}: {
  children: React.ReactNode;
  category?: { id: string; name: string; };
}) {
  const [state, formAction] = useActionState(upsertCategory, initialState);
  const { toast } = useToast();
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Éxito',
        description: state.message,
      });
      setOpen(false);
    } else if (state.message && state.errors) {
      toast({
        variant: 'destructive',
        title: 'Error de Validación',
        description: state.message,
      });
    } else if (state.message) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: state.message,
        });
    }
  }, [state, toast]);

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="sm:max-w-md">
        <form action={formAction}>
          <SheetHeader>
            <SheetTitle>{category ? 'Editar Categoría' : 'Añadir Nueva Categoría'}</SheetTitle>
            <SheetDescription>
              {category
                ? 'Actualiza el nombre de esta categoría.'
                : 'Añade una nueva categoría de equipo deportivo.'}
            </SheetDescription>
          </SheetHeader>
          <div className="grid gap-6 py-8">
            {category && <input type="hidden" name="id" value={category.id} />}
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Nombre
              </Label>
              <div className='col-span-3'>
                <Input id="name" name="name" defaultValue={category?.name} className="w-full" required/>
                {state.errors?.name && <p className="text-destructive text-xs mt-1">{state.errors.name[0]}</p>}
              </div>
            </div>
          </div>

          <SheetFooter>
            <SheetClose asChild>
              <Button variant="outline">Cancelar</Button>
            </SheetClose>
            <SubmitButton />
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
