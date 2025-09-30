import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Equipment } from '@/lib/types';
import { StatusBadge } from './status-badge';
import { ArrowRight } from 'lucide-react';

interface EquipmentCardProps {
  equipment: Equipment;
}

export function EquipmentCard({ equipment }: EquipmentCardProps) {
  return (
    <Link href={`/equipment/${equipment.idEquipo}`} className="group block">
      <Card className="h-full overflow-hidden transition-all group-hover:shadow-xl group-hover:border-primary/50">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            <Image
              src={equipment.foto || `https://picsum.photos/seed/${equipment.idEquipo}/600/400`}
              alt={equipment.nombre}
              data-ai-hint={'sports equipment'}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
            <StatusBadge status={equipment.estado} className="absolute top-2 right-2" />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex flex-col">
          <CardTitle className="text-lg mb-2">{equipment.nombre}</CardTitle>
          <CardDescription className="line-clamp-2 text-sm flex-grow">
            {equipment.descripcion}
          </CardDescription>
          <div className="mt-4 flex items-center justify-end text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            Ver Detalles <ArrowRight className="ml-2 h-4 w-4" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
