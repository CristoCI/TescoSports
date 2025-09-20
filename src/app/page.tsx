import { EquipmentCard } from '@/components/equipment-card';
import { PageHeader } from '@/components/page-header';
import { equipmentData } from '@/lib/data';

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8">
      <PageHeader
        title="Catálogo de Equipos"
        description="Explora y reserva el equipo deportivo disponible para alquilar."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {equipmentData.map((equipment) => (
          <EquipmentCard key={equipment.id} equipment={equipment} />
        ))}
      </div>
    </main>
  );
}
