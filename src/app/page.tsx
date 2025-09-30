import Link from 'next/link';
import { EquipmentCard } from '@/components/equipment-card';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { getEquipmentData } from '@/lib/data';
import type { Equipment } from '@/lib/types';
import { ArrowRight } from 'lucide-react';

export default async function Home() {
  const equipmentData = await getEquipmentData();

  const equipmentByCategory = equipmentData.reduce((acc, equipment) => {
    const categoryName = equipment.category.name;
    if (!acc[categoryName]) {
      acc[categoryName] = {
        id: equipment.category.id,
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
        description="Explora y reserva el equipo deportivo disponible para alquilar."
      />
      <div className="space-y-12">
        {Object.entries(equipmentByCategory).map(([categoryName, { id, equipments }]) => (
          <div key={categoryName}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold tracking-tight">{categoryName}</h2>
              <Button asChild variant="link" className="text-primary">
                <Link href={`/category/${id}`}>
                  Ver todo <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {equipments.slice(0, 3).map((equipment) => (
                <EquipmentCard key={equipment.id} equipment={equipment} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
