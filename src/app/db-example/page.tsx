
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

  const insertQuery = `
INSERT INTO rentas (
  equipmentId, 
  equipmentName, 
  studentName, 
  rentalDate, 
  returnDate
) 
VALUES (?, ?, ?, ?, ?);
  `.trim();

  const queryParams = [
    'bball-01',
    'Balón de Baloncesto',
    'Estudiante de Ejemplo',
    new Date().toISOString().slice(0, 10), // Formato YYYY-MM-DD
    null
  ];


  return (
    <>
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
              A continuación se muestra un ejemplo de la consulta SQL para insertar un nuevo alquiler. No se ejecuta realmente para evitar errores, ya que no hay un sistema de usuarios activo.
            </p>
            <h3 className="font-semibold mb-2 mt-4">Consulta SQL:</h3>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
              <code>
                {insertQuery}
              </code>
            </pre>
            <h3 className="font-semibold mb-2 mt-4">Parámetros:</h3>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
              <code>
                {JSON.stringify(queryParams, null, 2)}
              </code>
            </pre>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

    