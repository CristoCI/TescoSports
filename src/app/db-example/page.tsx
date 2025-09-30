import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getUsers } from '@/lib/data';
import { AlertCircle } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export default async function DbExamplePage() {
  const users = await getUsers();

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
    '2024-06-01', // YYYY-MM-DD format
    '15:30:00', // HH:MM:SS format
    '2024-06-08', // 7 days from now
    'Alquilado',
    'supervisor-uid'
  ];

  return (
    <>
      <PageHeader
        title="Ejemplo de Base de Datos"
        description="La aplicación está actualmente en modo de demostración y utiliza datos estáticos."
      />

       <Alert variant="destructive" className="mb-8">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Modo Demostración Activo</AlertTitle>
          <AlertDescription>
           Las consultas a la base de datos están deshabilitadas. Los datos que ves a continuación son de muestra y no provienen de una base de datos real. Para conectar tu base de datos, sigue las instrucciones en <strong>/src/lib/db.ts</strong>.
          </AlertDescription>
        </Alert>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>SELECT de 'usuarios' (Datos de Muestra)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Estos son los usuarios de muestra de <code>/src/lib/data.ts</code>.
            </p>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
              <code>{JSON.stringify(users, null, 2)}</code>
            </pre>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Ejemplo de INSERT en 'rentas'</CardTitle>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground mb-4">
              A continuación se muestra un ejemplo de la consulta SQL y los parámetros para insertar un nuevo alquiler.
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
