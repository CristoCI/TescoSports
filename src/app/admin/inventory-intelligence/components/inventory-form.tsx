'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getInventorySuggestion } from '../actions';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { BrainCircuit, Lightbulb, LoaderCircle } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  message: null,
  errors: null,
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full" size="lg">
      {pending ? (
        <>
          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <BrainCircuit className="mr-2 h-4 w-4" />
          Generate Suggestion
        </>
      )}
    </Button>
  );
}

export function InventoryForm({ sampleHistoricalData, sampleInventoryData }: { sampleHistoricalData: string; sampleInventoryData: string; }) {
  const [state, formAction] = useFormState(getInventorySuggestion, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && (state.errors || state.message.includes('error'))) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle>Input Data</CardTitle>
          <CardDescription>Provide details about your inventory and its usage. We've pre-filled it with sample data.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="historicalUsageData">Historical Usage Data</Label>
              <Textarea
                id="historicalUsageData"
                name="historicalUsageData"
                placeholder="e.g., - Basketball rented on 5/10/2024..."
                rows={8}
                defaultValue={sampleHistoricalData}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentInventoryLevels">Current Inventory Levels</Label>
              <Textarea
                id="currentInventoryLevels"
                name="currentInventoryLevels"
                placeholder="e.g., - Basketball: 1 unit (Available)..."
                rows={8}
                defaultValue={sampleInventoryData}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="demandForecast">Demand Forecast (Optional)</Label>
              <Textarea
                id="demandForecast"
                name="demandForecast"
                placeholder="e.g., Increased demand for volleyballs expected next month due to tournament."
                rows={4}
              />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      <Card className="sticky top-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="text-primary" /> AI Suggestion
          </CardTitle>
          <CardDescription>The optimal inventory levels suggested by AI will appear here.</CardDescription>
        </CardHeader>
        <CardContent>
          {useFormStatus().pending && (
            <div className="flex items-center justify-center p-8 space-x-2 text-muted-foreground animate-pulse">
              <LoaderCircle className="h-5 w-5" />
              <span>Analyzing data...</span>
            </div>
          )}
          {state.data && (
            <div className="space-y-4">
              <Alert>
                <AlertTitle className="font-bold">Suggested Quantities</AlertTitle>
                <AlertDescription className="whitespace-pre-wrap">
                  {state.data.suggestedQuantities}
                </AlertDescription>
              </Alert>
              <Alert>
                <AlertTitle className="font-bold">Rationale</AlertTitle>
                <AlertDescription className="whitespace-pre-wrap">
                  {state.data.rationale}
                </AlertDescription>
              </Alert>
            </div>
          )}
          {!useFormStatus().pending && !state.data && (
              <div className="text-center text-muted-foreground p-8 border-dashed border-2 rounded-lg">
                  Your results will be shown here.
              </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
