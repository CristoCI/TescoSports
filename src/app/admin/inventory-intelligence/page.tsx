import { PageHeader } from "@/components/page-header";
import { InventoryForm } from "./components/inventory-form";
import { getEquipmentData, rentalHistoryData } from "@/lib/data";

async function generateSampleData() {
  const equipmentData = await getEquipmentData();
  
  const historicalUsage = rentalHistoryData
    .map(r => `- ${r.equipmentName} alquilado el ${r.rentalDate.toLocaleDateString()}`)
    .join('\n');
  
  const currentInventory = equipmentData
    .map(e => `- ${e.name}: 1 unidad (${e.status})`)
    .join('\n');

  return { historicalUsage, currentInventory };
}

export default async function InventoryIntelligencePage() {
  const { historicalUsage, currentInventory } = await generateSampleData();
  
  return (
    <>
      <PageHeader
        title="Inteligencia de Inventario"
        description="Proporcione datos históricos para recibir sugerencias de inventario impulsadas por IA."
      />
      <InventoryForm 
        sampleHistoricalData={historicalUsage}
        sampleInventoryData={currentInventory}
      />
    </>
  );
}
