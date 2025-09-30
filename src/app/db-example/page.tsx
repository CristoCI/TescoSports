import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getUsers } from '@/lib/data';
import type { User } from '@/lib/types';
import 'dotenv/config'

export default async function DbExamplePage() {
  let users: User[] = [];
  let error: string | null = null;
  
  try {
    users = await getUsers();
  } catch (e: any) {
    error = `Error al conectar con la base de datos: ${e.message}`;
  }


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
    new Date().toISOString().slice(0, 10), // Formato YYYY-MM-DD
    new Date().toTimeString().slice(0, 8), // Formato HH:MM:SS
    new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10), // 3 días a partir de ahora
    'Alquilado',
    'supervisor-uid'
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
            <p className="mt-2 text-sm">Asegúrate de que las variables de entorno de la base de datos (.env) estén configuradas correctamente.</p>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>SELECT de 'usuarios'</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              {users.length > 0 
                ? `Mostrando los primeros ${Math.min(5, users.length)} usuarios encontrados en la base de datos.`
                : 'No se encontraron usuarios o hubo un error al consultar la base de datos.'
              }
            </p>
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
              <code>{JSON.stringify(users.slice(0, 5), null, 2)}</code>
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
