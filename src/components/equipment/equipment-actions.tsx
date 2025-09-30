'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from '@/components/ui/button';
import { MoreVertical, Pen, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { deleteEquipment } from './actions';
import type { Equipment } from '@/lib/types';
import { UpsertEquipmentSheet } from './upsert-equipment-sheet';

export function EquipmentActions({ equipment }: { equipment: Equipment }) {
  const [isDeleteAlertOpen, setDeleteAlertOpen] = useState(false);
  const { toast } = useToast();

  const handleDelete = async () => {
    const result = await deleteEquipment(equipment.idEquipo);
     if (result.success) {
        toast({
            title: "Éxito",
            description: result.message,
        });
    } else {
        toast({
            variant: "destructive",
            title: "Error",
            description: result.message,
        });
    }
    setDeleteAlertOpen(false);
  }

  return (
    <>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
            <Button aria-haspopup="true" size="icon" variant="ghost" className="h-8 w-8 bg-background/50 hover:bg-background/80">
                <MoreVertical className="h-4 w-4" />
                <span className="sr-only">Menú de acciones</span>
            </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <UpsertEquipmentSheet 
                category={{id: equipment.categoria.toLowerCase().replace(/\s/g, '-'), name: equipment.categoria}} 
                equipment={equipment}
            >
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    <Pen className="mr-2 h-4 w-4" />
                    Editar
                </DropdownMenuItem>
            </UpsertEquipmentSheet>
            <DropdownMenuItem onClick={() => setDeleteAlertOpen(true)} className="text-destructive" onSelect={(e) => e.preventDefault()}>
                <Trash2 className="mr-2 h-4 w-4" />
                Eliminar
            </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>


        <AlertDialog open={isDeleteAlertOpen} onOpenChange={setDeleteAlertOpen}>
            <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>¿Estás seguro de que quieres eliminar?</AlertDialogTitle>
                <AlertDialogDescription>
                Esta acción no se puede deshacer. Esto eliminará permanentemente el equipo
                <span className='font-bold'> {equipment.nombre}</span>.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className='bg-destructive hover:bg-destructive/90'>
                    Sí, eliminar
                </AlertDialogAction>
            </AlertDialogFooter>
            </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
