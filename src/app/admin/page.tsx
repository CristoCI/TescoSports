import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, BrainCircuit, ListOrdered } from 'lucide-react';
import { getEquipmentData } from '@/lib/data';

export default async function AdminDashboardPage() {
  const equipmentData = await getEquipmentData();
  const totalEquipment = equipmentData.reduce((sum, item) => sum + item.cantidadTotal, 0);
  const availableItems = equipmentData.reduce((sum, item) => sum + item.cantidadDisponible, 0);
  const rentedItems = totalEquipment - availableItems;

  return (
    <>
      <PageHeader
        title="Panel de Administración"
        description="Gestiona el inventario y obtén información sobre el uso del equipo."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Equipo Total</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{totalEquipment}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Disponibles</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-accent">{availableItems}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Alquilados</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-muted-foreground">{rentedItems}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BrainCircuit className="text-primary" /> Inteligencia de Inventario
            </CardTitle>
            <CardDescription>
              Usa IA para obtener sugerencias de niveles de inventario óptimos basados en datos de uso.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow" />
          <CardFooter>
            <Button asChild className='w-full'>
              <Link href="/admin/inventory-intelligence">
                Obtener Sugerencias <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ListOrdered className="text-primary" /> Gestionar Inventario
            </CardTitle>
            <CardDescription>
              Ver, añadir, editar y eliminar artículos de equipo en el catálogo.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow" />
          <CardFooter>
             <Button asChild className='w-full'>
              <Link href="/admin/inventory-management">
                Gestionar Artículos <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}
