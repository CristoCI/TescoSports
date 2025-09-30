import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getEquipmentById } from '@/lib/data';
import { PageHeader } from '@/components/page-header';
import { StatusBadge } from '@/components/status-badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { EquipmentReservationCard } from './components/equipment-reservation-card';

export default async function EquipmentDetailsPage({ params }: { params: { id: string } }) {
  const equipment = await getEquipmentById(params.id);

  if (!equipment) {
    notFound();
  }

  return (
    <>
      <PageHeader title={equipment.nombre} />

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="relative aspect-video w-full overflow-hidden rounded-lg shadow-lg mb-4">
            <Image
              src={equipment.foto || `https://picsum.photos/seed/${equipment.idEquipo}/600/400`}
              alt={equipment.nombre}
              fill
              className="object-cover"
            />
            <StatusBadge status={equipment.estado} className="absolute top-3 right-3" />
          </div>
          <p className="mt-4 text-muted-foreground">{equipment.descripcion}</p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Detalles</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className='flex justify-between'><span>Categoría:</span> <span className='font-bold'>{equipment.categoria}</span></li>
                  <li className='flex justify-between'><span>Total:</span> <span className='font-bold'>{equipment.cantidadTotal}</span></li>
                  <li className='flex justify-between'><span>Disponibles:</span> <span className='font-bold'>{equipment.cantidadDisponible}</span></li>
              </ul>
            </CardContent>
          </Card>

          <EquipmentReservationCard equipmentStatus={equipment.estado} />
        </div>
      </div>
    </>
  );
}
