import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DbExamplePage() {
  const errorMessage = "La conexión a la base de datos se ha deshabilitado en este modo de demostración. Los datos que se muestran en la aplicación son estáticos.";

  const insertQuery = `
INSERT INTO rentas (
  idEquipo, 
  idUsuario, 
  fechaRenta,
  horaRenta,
  fechaDevolucionProgramada,
  estado,
  supervisor
) 
VALUES (?, ?, ?, ?, ?, ?, ?);
  `.trim();

  const queryParams = [
    'bball-01',
    'some-user-uid',
    new Date().toISOString().slice(0, 10), // YYYY-MM-DD format
    new Date().toTimeString().slice(0, 8), // HH:MM:SS format
    new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10), // 3 days from now
    'Alquilado',
    'supervisor-uid'
  ];

  return (
    <>
      <PageHeader
        title="Ejemplo de Base de Datos"
        description="Ejemplos de cómo realizar consultas a la base de datos MySQL."
      />

      <Card className="mb-8 bg-destructive text-destructive-foreground">
        <CardHeader>
          <CardTitle>Modo de Demostración Activo</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{errorMessage}</p>
        </CardContent>
      </Card>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>SELECT de 'usuarios'</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              La consulta a la base de datos está deshabilitada.
            </p>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
              <code>{JSON.stringify([], null, 2)}</code>
            </pre>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Ejemplo de INSERT en 'rentas'</CardTitle>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground mb-4">
              A continuación se muestra un ejemplo de la consulta SQL y los parámetros para insertar un nuevo alquiler. La ejecución está deshabilitada.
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
