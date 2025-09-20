'use client';

import { useFormStatus } from 'react-dom';
import { getInventorySuggestion } from '../actions';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { BrainCircuit, Lightbulb, LoaderCircle } from 'lucide-react';
import { useEffect, useActionState } from 'react';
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
          Generando...
        </>
      ) : (
        <>
          <BrainCircuit className="mr-2 h-4 w-4" />
          Generar Sugerencia
        </>
      )}
    </Button>
  );
}

export function InventoryForm({ sampleHistoricalData, sampleInventoryData }: { sampleHistoricalData: string; sampleInventoryData: string; }) {
  const [state, formAction] = useActionState(getInventorySuggestion, initialState);
  const { toast } = useToast();
  const { pending } = useFormStatus();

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
      <form action={formAction}>
        <Card>
          <CardHeader>
            <CardTitle>Datos de Entrada</CardTitle>
            <CardDescription>Proporcione detalles sobre su inventario y su uso. Lo hemos pre-llenado con datos de muestra.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="historicalUsageData">Datos Históricos de Uso</Label>
                <Textarea
                  id="historicalUsageData"
                  name="historicalUsageData"
                  placeholder="ej., - Baloncesto alquilado el 10/05/2024..."
                  rows={8}
                  defaultValue={sampleHistoricalData}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentInventoryLevels">Niveles de Inventario Actuales</Label>
                <Textarea
                  id="currentInventoryLevels"
                  name="currentInventoryLevels"
                  placeholder="ej., - Baloncesto: 1 unidad (Disponible)..."
                  rows={8}
                  defaultValue={sampleInventoryData}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="demandForecast">Previsión de Demanda (Opcional)</Label>
                <Textarea
                  id="demandForecast"
                  name="demandForecast"
                  placeholder="ej., Se espera un aumento de la demanda de balones de voleibol el próximo mes debido a un torneo."
                  rows={4}
                />
              </div>
              <SubmitButton />
          </CardContent>
        </Card>
      </form>
      
      <Card className="sticky top-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="text-primary" /> Sugerencia de IA
          </CardTitle>
          <CardDescription>Los niveles óptimos de inventario sugeridos por la IA aparecerán aquí.</CardDescription>
        </CardHeader>
        <CardContent>
          {pending && (
            <div className="flex items-center justify-center p-8 space-x-2 text-muted-foreground animate-pulse">
              <LoaderCircle className="h-5 w-5" />
              <span>Analizando datos...</span>
            </div>
          )}
          {state.data && (
            <div className="space-y-4">
              <Alert>
                <AlertTitle className="font-bold">Cantidades Sugeridas</AlertTitle>
                <AlertDescription className="whitespace-pre-wrap">
                  {state.data.suggestedQuantities}
                </AlertDescription>
              </Alert>
              <Alert>
                <AlertTitle className="font-bold">Justificación</AlertTitle>
                <AlertDescription className="whitespace-pre-wrap">
                  {state.data.rationale}
                </AlertDescription>
              </Alert>
            </div>
          )}
          {!pending && !state.data && (
              <div className="text-center text-muted-foreground p-8 border-dashed border-2 rounded-lg">
                  Tus resultados se mostrarán aquí.
              </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
