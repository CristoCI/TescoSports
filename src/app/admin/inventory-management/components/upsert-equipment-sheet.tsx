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
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { upsertEquipment } from '../actions';
import type { Equipment } from '@/lib/types';
import { useActionState, useEffect, useRef, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { LoaderCircle } from 'lucide-react';

const initialState = {
  message: '',
  errors: undefined,
  success: false,
};

function SubmitButton() {
    // NOTE: This is a workaround to get the pending state from the form
    const [pending, setPending] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        const form = formRef.current;
        if (!form) return;

        const handleSubmission = (event: Event) => {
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
        if(btn) {
            // @ts-ignore
            formRef.current = btn.form;
        }
      }}>
        {pending && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
        Guardar Cambios
      </Button>
    );
}

export function UpsertEquipmentSheet({
  children,
  equipment,
}: {
  children: React.ReactNode;
  equipment?: Equipment;
}) {
  const [state, formAction] = useActionState(upsertEquipment, initialState);
  const { toast } = useToast();
  const [isOpen, setOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Éxito',
        description: state.message,
      });
      setOpen(false);
      // Reset form state if needed, though unmounting will do this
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
      <SheetContent className="sm:max-w-lg">
        <form action={formAction} ref={formRef}>
          <SheetHeader>
            <SheetTitle>{equipment ? 'Editar Equipo' : 'Añadir Nuevo Equipo'}</SheetTitle>
            <SheetDescription>
              {equipment
                ? 'Actualiza los detalles de este equipo.'
                : 'Añade un nuevo artículo al catálogo de inventario.'}
            </SheetDescription>
          </SheetHeader>
          <div className="grid gap-6 py-8">
            {equipment && <input type="hidden" name="idEquipo" value={equipment.idEquipo} />}
            
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="nombre" className="text-right">
                Nombre
              </Label>
              <div className='col-span-3'>
                <Input id="nombre" name="nombre" defaultValue={equipment?.nombre} className="w-full" required/>
                {state.errors?.nombre && <p className="text-destructive text-xs mt-1">{state.errors.nombre[0]}</p>}
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="categoria" className="text-right">
                Categoría
              </Label>
              <div className='col-span-3'>
                <Input id="categoria" name="categoria" defaultValue={equipment?.categoria} className="w-full" required />
                {state.errors?.categoria && <p className="text-destructive text-xs mt-1">{state.errors.categoria[0]}</p>}
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="descripcion" className="text-right">
                Descripción
              </Label>
              <div className='col-span-3'>
                <Textarea id="descripcion" name="descripcion" defaultValue={equipment?.descripcion} className="w-full" rows={4} required/>
                {state.errors?.descripcion && <p className="text-destructive text-xs mt-1">{state.errors.descripcion[0]}</p>}
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="cantidadTotal" className="text-right">
                Cantidad Total
              </Label>
               <div className='col-span-3'>
                <Input id="cantidadTotal" name="cantidadTotal" type="number" defaultValue={equipment?.cantidadTotal} className="w-full" required/>
                {state.errors?.cantidadTotal && <p className="text-destructive text-xs mt-1">{state.errors.cantidadTotal[0]}</p>}
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="cantidadDisponible" className="text-right">
                Cantidad Disp.
              </Label>
              <div className='col-span-3'>
                <Input id="cantidadDisponible" name="cantidadDisponible" type="number" defaultValue={equipment?.cantidadDisponible} className="w-full" required/>
                {state.errors?.cantidadDisponible && <p className="text-destructive text-xs mt-1">{state.errors.cantidadDisponible[0]}</p>}
              </div>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="estado" className="text-right">
                Estado
              </Label>
              <div className='col-span-3'>
                <Select name="estado" defaultValue={equipment?.estado}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available">Disponible</SelectItem>
                    <SelectItem value="Rented">Alquilado</SelectItem>
                    <SelectItem value="In-Repair">En Reparación</SelectItem>
                  </SelectContent>
                </Select>
                 {state.errors?.estado && <p className="text-destructive text-xs mt-1">{state.errors.estado[0]}</p>}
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
