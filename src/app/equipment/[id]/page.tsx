import Image from 'next/image';
import { notFound } from 'next/navigation';
import { equipmentData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PageHeader } from '@/components/page-header';
import { StatusBadge } from '@/components/status-badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { EquipmentReservationCard } from './components/equipment-reservation-card';

export default function EquipmentDetailsPage({ params }: { params: { id: string } }) {
  const equipment = equipmentData.find((e) => e.id === params.id);

  if (!equipment) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === equipment.imageId);

  return (
    <main className="container mx-auto px-4 py-8">
      <PageHeader title={equipment.name} />

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="relative aspect-video w-full overflow-hidden rounded-lg shadow-lg mb-4">
            <Image
              src={placeholder?.imageUrl || `https://picsum.photos/seed/${equipment.id}/600/400`}
              alt={placeholder?.description || equipment.name}
              data-ai-hint={placeholder?.imageHint || 'sports equipment'}
              fill
              className="object-cover"
            />
            <StatusBadge status={equipment.status} className="absolute top-3 right-3" />
          </div>
          <p className="mt-4 text-muted-foreground">{equipment.description}</p>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Reglas de Alquiler</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {equipment.rules.map((rule, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-accent mr-2 mt-0.5 shrink-0" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <EquipmentReservationCard equipmentStatus={equipment.status} />
        </div>
      </div>
    </main>
  );
}
