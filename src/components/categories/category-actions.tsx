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
import { UpsertCategorySheet } from './upsert-category-sheet';
import { useState } from 'react';
import { deleteCategory } from './actions';
import { useToast } from '@/hooks/use-toast';

type Category = {
    id: string;
    name: string;
}

export function CategoryActions({ category }: { category: Category }) {
  const [isDeleteAlertOpen, setDeleteAlertOpen] = useState(false);
  const { toast } = useToast();

  const handleDelete = async () => {
    // This is a placeholder. In a real app, you'd call a server action.
    console.log('Deleting category:', category.id);
    const result = await deleteCategory(category.id);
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
            <UpsertCategorySheet category={category}>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    <Pen className="mr-2 h-4 w-4" />
                    Editar
                </DropdownMenuItem>
            </UpsertCategorySheet>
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
                Esta acción no se puede deshacer. Esto eliminará permanentemente la categoría
                <span className='font-bold'> {category.name}</span> y todo el equipo asociado.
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
