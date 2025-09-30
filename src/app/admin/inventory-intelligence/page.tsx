import { PageHeader } from "@/components/page-header";
import { InventoryForm } from "./components/inventory-form";
import { getEquipmentData, getRentalHistory } from "@/lib/data";

async function generateSampleData() {
  const equipmentData = await getEquipmentData();
  const rentalHistoryData = await getRentalHistory();
  
  const historicalUsage = rentalHistoryData
    .map(r => `- ${r.equipmentName} alquilado el ${new Date(r.fechaRenta).toLocaleDateString()}`)
    .join('\n');
  
  const currentInventory = equipmentData
    .map(e => `- ${e.nombre}: ${e.cantidadTotal} unidades (${e.estado})`)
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
