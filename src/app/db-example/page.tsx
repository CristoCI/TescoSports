import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default async function DbExamplePage() {
  // Se ha eliminado la consulta real a la base de datos para evitar errores de conexión.
  // Ahora se utilizan datos de ejemplo.
  const users: any[] = [
    { id: 1, nombre: 'Usuario de Ejemplo 1', email: 'ejemplo1@test.com' },
    { id: 2, nombre: 'Usuario de Ejemplo 2', email: 'ejemplo2@test.com' },
  ];
  let error: string | null = null;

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
              Mostrando datos de ejemplo. La consulta a la base de datos real ha sido desactivada.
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
