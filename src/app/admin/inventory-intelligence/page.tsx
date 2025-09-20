import { PageHeader } from "@/components/page-header";
import { InventoryForm } from "./components/inventory-form";
import { equipmentData, rentalHistoryData } from "@/lib/data";

function generateSampleData() {
  const historicalUsage = rentalHistoryData
    .map(r => `- ${r.equipmentName} alquilado el ${r.rentalDate.toLocaleDateString()}`)
    .join('\n');
  
  const currentInventory = equipmentData
    .map(e => `- ${e.name}: 1 unidad (${e.status})`)
    .join('\n');

  return { historicalUsage, currentInventory };
}

export default function InventoryIntelligencePage() {
  const { historicalUsage, currentInventory } = generateSampleData();
  
  return (
    <main className="container mx-auto px-4 py-8">
      <PageHeader
        title="Inteligencia de Inventario"
        description="Proporcione datos históricos para recibir sugerencias de inventario impulsadas por IA."
      />
      <InventoryForm 
        sampleHistoricalData={historicalUsage}
        sampleInventoryData={currentInventory}
      />
    </main>
  );
}
