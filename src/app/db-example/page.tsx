import { query } from '@/lib/db';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const runtime = 'nodejs';

export default async function DbExamplePage() {
  let users: any[] = [];
  let insertResult: any = null;
  let error: string | null = null;

  try {
    // Ejemplo de SELECT
    const selectQuery = 'SELECT * FROM usuarios LIMIT 10';
    users = await query(selectQuery, []) as any[];

    // Ejemplo de INSERT
    // Nota: Asegúrate de que los IDs existan en tus tablas 'usuarios' y 'equipos'
    // Este es un ejemplo y puede que necesites ajustar los IDs.
    const insertQuery = 'INSERT INTO rentas (id_usuario, id_equipo, fecha_renta, fecha_devolucion_estimada, estado) VALUES (?, ?, ?, ?, ?)';
    const fechaRenta = new Date();
    const fechaDevolucion = new Date();
    fechaDevolucion.setDate(fechaRenta.getDate() + 7);
    
    // Asumimos que el usuario con id 1 y equipo con id 1 existen
    const params = [1, 'bball-01', fechaRenta, fechaDevolucion, 'Rentado'];
    
    // El INSERT se comentará por defecto para no añadir datos en cada recarga.
    // Descomenta la siguiente línea para probar la inserción:
    // insertResult = await query(insertQuery, params);

  } catch (e: any) {
    error = e.message;
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <PageHeader
        title="Ejemplo de Base de Datos"
        description="Ejemplos de cómo realizar consultas a la base de datos MySQL."
      />

      {error && (
        <Card className="mb-8 bg-destructive text-destructive-foreground">
          <CardHeader>
            <CardTitle>Error de Base de Datos</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error}</p>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>SELECT de `usuarios`</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Mostrando los primeros 10 usuarios encontrados en la tabla `usuarios`.
            </p>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
              <code>{JSON.stringify(users, null, 2)}</code>
            </pre>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>INSERT en `rentas`</CardTitle>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground mb-4">
              Ejemplo de una consulta INSERT. El resultado de la inserción aparecerá aquí.
              Por defecto, la consulta está comentada en el código para evitar inserciones duplicadas en cada recarga de la página.
            </p>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
              <code>
                {insertResult
                  ? JSON.stringify(insertResult, null, 2)
                  : 'La consulta INSERT está comentada en `src/app/db-example/page.tsx`.'}
              </code>
            </pre>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
