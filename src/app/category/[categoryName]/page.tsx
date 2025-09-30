import { notFound } from 'next/navigation';
import { EquipmentCard } from '@/components/equipment-card';
import { PageHeader } from '@/components/page-header';
import { getEquipmentData } from '@/lib/data';

export default async function CategoryPage({ params }: { params: { categoryName: string } }) {
  const categoryId = params.categoryName;
  const equipmentData = await getEquipmentData();
  const filteredEquipment = equipmentData.filter((e) => e.category.id === categoryId);

  if (filteredEquipment.length === 0) {
    // We could show a "No equipment in this category" message,
    // but for now, we'll just 404 if the category doesn't exist or is empty.
    notFound();
  }

  const categoryName = filteredEquipment[0].category.name;

  return (
    <>
      <PageHeader
        title={categoryName}
        description={`Explora todo el equipo disponible en la categoría de ${categoryName.toLowerCase()}.`}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEquipment.map((equipment) => (
          <EquipmentCard key={equipment.id} equipment={equipment} />
        ))}
      </div>
    </>
  );
}
