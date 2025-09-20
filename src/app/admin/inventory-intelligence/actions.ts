'use server';

import { suggestOptimalInventory, InventorySuggestionInput } from '@/ai/flows/inventory-suggestion';
import { z } from 'zod';

const ActionInputSchema = z.object({
  historicalUsageData: z.string().min(1, 'Historical data cannot be empty.'),
  currentInventoryLevels: z.string().min(1, 'Current inventory cannot be empty.'),
  demandForecast: z.string().optional(),
});

type SuggestionState = {
    message: string | null;
    errors: {
        historicalUsageData?: string[];
        currentInventoryLevels?: string[];
        demandForecast?: string[];
    } | null;
    data: {
        suggestedQuantities: string;
        rationale: string;
    } | null;
}

export async function getInventorySuggestion(prevState: SuggestionState, formData: FormData): Promise<SuggestionState> {
  const input = {
    historicalUsageData: formData.get('historicalUsageData'),
    currentInventoryLevels: formData.get('currentInventoryLevels'),
    demandForecast: formData.get('demandForecast'),
  };

  const validatedFields = ActionInputSchema.safeParse(input);

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
      data: null,
    };
  }

  try {
    const result = await suggestOptimalInventory(validatedFields.data as InventorySuggestionInput);
    return {
      message: 'Suggestion generated successfully.',
      errors: null,
      data: result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An AI error occurred while generating the suggestion.',
      errors: null,
      data: null,
    };
  }
}
