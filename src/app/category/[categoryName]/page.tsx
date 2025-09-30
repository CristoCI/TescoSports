import { notFound } from 'next/navigation';
import { EquipmentCard } from '@/components/equipment-card';
import { PageHeader } from '@/components/page-header';
import { getEquipmentData } from '@/lib/data';
import { UpsertEquipmentSheet } from '@/components/equipment/upsert-equipment-sheet';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import type { Equipment } from '@/lib/types';

export default async function CategoryPage({ params }: { params: { categoryName: string } }) {
  const categoryId = params.categoryName;
  const equipmentData = await getEquipmentData();
  
  // Decodificar el nombre de la categoría de la URL
  const decodedCategoryName = decodeURIComponent(categoryId);
  
  const filteredEquipment = equipmentData.filter((e) => e.categoria.toLowerCase().replace(/\s/g, '-') === decodedCategoryName.toLowerCase().replace(/\s/g, '-'));

  if (filteredEquipment.length === 0) {
    // We could show a "No equipment in this category" message,
    // but for now, we'll just 404 if the category doesn't exist or is empty.
    notFound();
  }

  // Tomar el nombre de la categoría del primer elemento encontrado
  const categoryName = filteredEquipment[0].categoria;
  const categorySlug = categoryName.toLowerCase().replace(/\s/g, '-');


  return (
    <>
      <PageHeader
        title={categoryName}
        description={`Explora todo el equipo disponible en la categoría de ${categoryName.toLowerCase()}.`}
      >
        <UpsertEquipmentSheet category={{id: categorySlug, name: categoryName}} >
            <Button>
                <PlusCircle className="mr-2" />
                Añadir Equipo
            </Button>
        </UpsertEquipmentSheet>
      </PageHeader>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEquipment.map((equipment: Equipment) => (
          <EquipmentCard key={equipment.idEquipo} equipment={equipment} />
        ))}
      </div>
    </>
  );
}
