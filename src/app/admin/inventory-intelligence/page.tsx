import { PageHeader } from "@/components/page-header";
import { InventoryForm } from "./components/inventory-form";
import { equipmentData, rentalHistoryData } from "@/lib/data";

function generateSampleData() {
  const historicalUsage = rentalHistoryData
    .map(r => `- ${r.equipmentName} rented on ${r.rentalDate.toLocaleDateString()}`)
    .join('\n');
  
  const currentInventory = equipmentData
    .map(e => `- ${e.name}: 1 unit (${e.status})`)
    .join('\n');

  return { historicalUsage, currentInventory };
}

export default function InventoryIntelligencePage() {
  const { historicalUsage, currentInventory } = generateSampleData();
  
  return (
    <main className="container mx-auto px-4 py-8">
      <PageHeader
        title="Inventory Intelligence"
        description="Provide historical data to receive AI-powered inventory suggestions."
      />
      <InventoryForm 
        sampleHistoricalData={historicalUsage}
        sampleInventoryData={currentInventory}
      />
    </main>
  );
}
