'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting optimal equipment quantities based on historical usage data.
 *
 * - suggestOptimalInventory - A function that triggers the inventory suggestion flow.
 * - InventorySuggestionInput - The input type for the suggestOptimalInventory function.
 * - InventorySuggestionOutput - The return type for the suggestOptimalInventory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InventorySuggestionInputSchema = z.object({
  historicalUsageData: z
    .string()
    .describe(
      'Historical data of equipment usage, including equipment type, rental dates, and frequency.'
    ),
  currentInventoryLevels: z
    .string()
    .describe('Current inventory levels for each equipment type.'),
  demandForecast: z.string().optional().describe('Optional: Predicted future demand for sports equipment.'),
});
export type InventorySuggestionInput = z.infer<typeof InventorySuggestionInputSchema>;

const InventorySuggestionOutputSchema = z.object({
  suggestedQuantities: z
    .string()
    .describe(
      'Suggested optimal quantities for each equipment type, based on historical data and demand forecasts.'
    ),
  rationale: z
    .string()
    .describe('Explanation of why the suggested quantities are optimal.'),
});
export type InventorySuggestionOutput = z.infer<typeof InventorySuggestionOutputSchema>;

export async function suggestOptimalInventory(
  input: InventorySuggestionInput
): Promise<InventorySuggestionOutput> {
  return inventorySuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'inventorySuggestionPrompt',
  input: {schema: InventorySuggestionInputSchema},
  output: {schema: InventorySuggestionOutputSchema},
  prompt: `You are an expert inventory management consultant for a sports equipment rental company.

  Based on the historical usage data and current inventory levels, suggest optimal equipment quantities to meet demand and minimize shortages.

  Consider any provided demand forecasts when making your suggestions.

  Historical Usage Data: {{{historicalUsageData}}}
  Current Inventory Levels: {{{currentInventoryLevels}}}
  Demand Forecast (Optional): {{{demandForecast}}}

  Provide a clear rationale for your suggested quantities.

  Output the suggested quantities and rationale in a structured format.`,
});

const inventorySuggestionFlow = ai.defineFlow(
  {
    name: 'inventorySuggestionFlow',
    inputSchema: InventorySuggestionInputSchema,
    outputSchema: InventorySuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
