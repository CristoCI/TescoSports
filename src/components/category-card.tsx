import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  categoryId: string;
  categoryName: string;
  equipmentImageId?: string; // Corresponde a la columna 'foto' que es una URL
}

export function CategoryCard({ categoryId, categoryName, equipmentImageId }: CategoryCardProps) {
  return (
    <Link href={`/category/${categoryId}`} className="group block">
      <Card className="h-full overflow-hidden transition-all group-hover:shadow-xl group-hover:border-primary/50">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            <Image
              src={equipmentImageId || `https://picsum.photos/seed/${categoryId}/600/400`}
              alt={categoryName}
              data-ai-hint={'sports category'}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex items-center justify-between">
          <CardTitle className="text-lg">{categoryName}</CardTitle>
          <div className="flex items-center text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            Ver Equipos <ArrowRight className="ml-2 h-4 w-4" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
