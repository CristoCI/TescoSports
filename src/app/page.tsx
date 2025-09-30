import { PageHeader } from '@/components/page-header';
import { getEquipmentData } from '@/lib/data';
import type { Equipment } from '@/lib/types';
import { CategoryCard } from '@/components/category-card';

export default async function Home() {
  const equipmentData = await getEquipmentData();

  const equipmentByCategory = equipmentData.reduce((acc, equipment) => {
    const categoryName = equipment.categoria;
    if (!acc[categoryName]) {
      acc[categoryName] = {
        // Crear un ID amigable para la URL a partir del nombre
        id: categoryName.toLowerCase().replace(/\s/g, '-'),
        equipments: []
      };
    }
    acc[categoryName].equipments.push(equipment);
    return acc;
  }, {} as Record<string, { id: string; equipments: Equipment[] }>);

  return (
    <>
      <PageHeader
        title="Catálogo de Equipos"
        description="Explora y reserva el equipo deportivo disponible para alquilar seleccionando una categoría."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(equipmentByCategory).map(([categoryName, { id, equipments }]) => (
          <CategoryCard 
            key={id} 
            categoryId={id}
            categoryName={categoryName}
            equipmentImageId={equipments[0]?.foto}
          />
        ))}
      </div>
    </>
  );
}
