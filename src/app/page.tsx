import { PageHeader } from '@/components/page-header';
import { getEquipmentData } from '@/lib/data';
import type { Equipment } from '@/lib/types';
import { CategoryCard } from '@/components/category-card';
import { UpsertCategorySheet } from '@/components/categories/upsert-category-sheet';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default async function Home() {
  const equipmentData = await getEquipmentData();

  // This logic should eventually be replaced by a query to a dedicated 'categories' table
  const categories = equipmentData.reduce((acc, equipment) => {
    const categoryName = equipment.categoria;
    if (!acc[categoryName]) {
      acc[categoryName] = {
        id: categoryName.toLowerCase().replace(/\s/g, '-'),
        name: categoryName,
        equipmentCount: 0,
        image: equipment.foto
      };
    }
    acc[categoryName].equipmentCount += 1;
    return acc;
  }, {} as Record<string, { id: string; name: string; equipmentCount: number, image: string; }>);


  return (
    <>
      <PageHeader
        title="Catálogo de Equipos"
        description="Gestiona categorías y explora el equipo disponible para alquilar."
      >
        <UpsertCategorySheet>
          <Button>
            <PlusCircle className="mr-2" />
            Añadir Categoría
          </Button>
        </UpsertCategorySheet>
      </PageHeader>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.values(categories).map((category) => (
          <CategoryCard 
            key={category.id} 
            category={category}
          />
        ))}
      </div>
    </>
  );
}
