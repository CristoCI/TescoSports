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
import { upsertEquipment } from './actions';
import { useActionState, useEffect, useRef, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { LoaderCircle } from 'lucide-react';
import { Textarea } from '../ui/textarea';
import type { Equipment, EquipmentStatus } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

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
        if(btn) { // @ts-ignore
            formRef.current = btn.form;
        }
      }}>
        {pending && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
        Guardar
      </Button>
    );
}

export function UpsertEquipmentSheet({
  children,
  category,
  equipment,
}: {
  children: React.ReactNode;
  category: { id: string; name: string; };
  equipment?: Equipment;
}) {
  const [state, formAction] = useActionState(upsertEquipment, initialState);
  const { toast } = useToast();
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) { // Reset state on close
        // TODO: Figure out a better way to reset the form action state
    }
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
  }, [state, toast, isOpen]);

  const statusOptions: EquipmentStatus[] = ['Available', 'Rented', 'In-Repair'];


  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="sm:max-w-lg overflow-y-auto">
        <form action={formAction}>
          <SheetHeader>
            <SheetTitle>{equipment ? 'Editar Equipo' : 'Añadir Nuevo Equipo'}</SheetTitle>
            <SheetDescription>
              {equipment
                ? `Actualiza los detalles del equipo "${equipment.nombre}".`
                : `Añade un nuevo equipo a la categoría "${category.name}".`}
            </SheetDescription>
          </SheetHeader>
          <div className="grid gap-6 py-8">
            {equipment && <input type="hidden" name="idEquipo" value={equipment.idEquipo} />}
            <input type="hidden" name="categoria" value={category.name} />
            
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre del Equipo</Label>
              <Input id="nombre" name="nombre" defaultValue={equipment?.nombre} required/>
              {state.errors?.nombre && <p className="text-destructive text-xs mt-1">{state.errors.nombre[0]}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="descripcion">Descripción</Label>
              <Textarea id="descripcion" name="descripcion" defaultValue={equipment?.descripcion} required rows={4}/>
              {state.errors?.descripcion && <p className="text-destructive text-xs mt-1">{state.errors.descripcion[0]}</p>}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="cantidadTotal">Cantidad Total</Label>
                    <Input id="cantidadTotal" name="cantidadTotal" type="number" defaultValue={equipment?.cantidadTotal} required min={0}/>
                    {state.errors?.cantidadTotal && <p className="text-destructive text-xs mt-1">{state.errors.cantidadTotal[0]}</p>}
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="cantidadDisponible">Cantidad Disponible</Label>
                    <Input id="cantidadDisponible" name="cantidadDisponible" type="number" defaultValue={equipment?.cantidadDisponible} required min={0}/>
                    {state.errors?.cantidadDisponible && <p className="text-destructive text-xs mt-1">{state.errors.cantidadDisponible[0]}</p>}
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="estado">Estado</Label>
                <Select name="estado" defaultValue={equipment?.estado} required>
                    <SelectTrigger>
                        <SelectValue placeholder="Selecciona un estado" />
                    </SelectTrigger>
                    <SelectContent>
                        {statusOptions.map(status => (
                            <SelectItem key={status} value={status}>
                                {status === 'Available' ? 'Disponible' : status === 'Rented' ? 'Alquilado' : 'En Reparación'}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                {state.errors?.estado && <p className="text-destructive text-xs mt-1">{state.errors.estado[0]}</p>}
            </div>

             <div className="space-y-2">
              <Label htmlFor="foto">URL de la Foto</Label>
              <Input id="foto" name="foto" defaultValue={equipment?.foto} placeholder="https://ejemplo.com/imagen.png"/>
              {state.errors?.foto && <p className="text-destructive text-xs mt-1">{state.errors.foto[0]}</p>}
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
