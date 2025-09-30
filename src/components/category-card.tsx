import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight, MoreVertical } from 'lucide-react';
import { CategoryActions } from './categories/category-actions';

interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    equipmentCount: number;
    image?: string;
  }
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Card className="h-full overflow-hidden flex flex-col">
      <CardHeader className="p-0 relative">
        <Link href={`/category/${category.id}`} className="group block">
          <div className="relative h-48 w-full">
            <Image
              src={category.image || `https://picsum.photos/seed/${category.id}/600/400`}
              alt={category.name}
              data-ai-hint={'sports category'}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
          </div>
        </Link>
        <div className="absolute top-2 right-2">
            <CategoryActions category={category} />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg">{category.name}</CardTitle>
        <CardDescription>{category.equipmentCount} artículo(s)</CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0">
         <Link href={`/category/${category.id}`} className="flex items-center text-sm font-semibold text-primary">
            Ver Equipos <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
      </CardFooter>
    </Card>
  );
}
