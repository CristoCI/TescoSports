import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Equipment } from '@/lib/types';
import { StatusBadge } from './status-badge';
import { ArrowRight } from 'lucide-react';

interface EquipmentCardProps {
  equipment: Equipment;
}

export function EquipmentCard({ equipment }: EquipmentCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === equipment.imageId);

  return (
    <Link href={`/equipment/${equipment.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-all group-hover:shadow-xl group-hover:border-primary/50">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            <Image
              src={placeholder?.imageUrl || `https://picsum.photos/seed/${equipment.id}/600/400`}
              alt={placeholder?.description || equipment.name}
              data-ai-hint={placeholder?.imageHint || 'sports equipment'}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
            <StatusBadge status={equipment.status} className="absolute top-2 right-2" />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex flex-col">
          <CardTitle className="text-lg mb-2">{equipment.name}</CardTitle>
          <CardDescription className="line-clamp-2 text-sm flex-grow">
            {equipment.description}
          </CardDescription>
          <div className="mt-4 flex items-center justify-end text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            Ver Detalles <ArrowRight className="ml-2 h-4 w-4" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
