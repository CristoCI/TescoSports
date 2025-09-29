import { query } from '@/lib/db';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default async function DbExamplePage() {
  let users: any[] = [];
  let insertResult: any = null;
  let error: string | null = null;

  try {
    // Ejemplo de SELECT
    const selectQuery = 'SELECT * FROM usuarios LIMIT 10';
    users = await query(selectQuery, []) as any[];

    // El ejemplo de INSERT ha sido eliminado ya que no hay sistema de login.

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
              El ejemplo de INSERT ha sido eliminado ya que no hay un sistema de inicio de sesión activo para asociar usuarios a las rentas.
            </p>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
              <code>
                {'Ejemplo de INSERT deshabilitado.'}
              </code>
            </pre>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
