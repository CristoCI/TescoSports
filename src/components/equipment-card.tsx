import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import type { Equipment } from '@/lib/types';
import { StatusBadge } from './status-badge';
import { ArrowRight } from 'lucide-react';
import { EquipmentActions } from './equipment/equipment-actions';

interface EquipmentCardProps {
  equipment: Equipment;
}

export function EquipmentCard({ equipment }: EquipmentCardProps) {
  return (
    <Card className="h-full overflow-hidden flex flex-col group">
      <CardHeader className="p-0 relative">
        <Link href={`/equipment/${equipment.idEquipo}`} className="group/link block">
          <div className="relative h-48 w-full">
            <Image
              src={equipment.foto || `https://picsum.photos/seed/${equipment.idEquipo}/600/400`}
              alt={equipment.nombre}
              data-ai-hint={'sports equipment'}
              fill
              className="object-cover transition-transform group-hover/link:scale-105"
            />
          </div>
        </Link>
        <div className="absolute top-2 right-2 flex items-center gap-2">
            <StatusBadge status={equipment.estado} />
            <EquipmentActions equipment={equipment} />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
          <CardTitle className="text-lg mb-2">{equipment.nombre}</CardTitle>
          <CardDescription className="line-clamp-2 text-sm">
            {equipment.descripcion}
          </CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0">
          <Link href={`/equipment/${equipment.idEquipo}`} className="flex items-center text-sm font-semibold text-primary">
            Ver Detalles <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
      </CardFooter>
    </Card>
  );
}
