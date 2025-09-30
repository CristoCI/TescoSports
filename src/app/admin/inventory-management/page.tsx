import { PageHeader } from '@/components/page-header';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { getEquipmentData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

export default async function InventoryManagementPage() {
  const equipment = await getEquipmentData();

  return (
    <>
      <PageHeader
        title="Gestión de Inventario"
        description="Añade, edita y elimina equipos de tu inventario."
      />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className='w-16'></TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Disponibles</TableHead>
                <TableHead>
                  <span className="sr-only">Acciones</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {equipment.map((item) => (
                <TableRow key={item.idEquipo}>
                   <TableCell>
                    <div className="relative h-10 w-10 rounded-md overflow-hidden">
                      <Image
                        src={item.foto || `https://picsum.photos/seed/${item.idEquipo}/100/100`}
                        alt={item.nombre}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{item.nombre}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.categoria}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={item.estado === 'Available' ? 'secondary' : 'default'}>
                      {item.estado}
                    </Badge>
                  </TableCell>
                  <TableCell>{item.cantidadTotal}</TableCell>
                  <TableCell>{item.cantidadDisponible}</TableCell>
                  <TableCell>
                    {/* EquipmentActions will go here */}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
