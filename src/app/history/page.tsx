import { PageHeader } from '@/components/page-header';
import { getRentalHistory } from '@/lib/data';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default async function RentalHistoryPage() {
  const rentalHistoryData = await getRentalHistory();

  return (
    <>
      <PageHeader
        title="Historial de Alquileres"
        description="Un registro de todos los alquileres de equipos pasados y actuales."
      />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Equipo</TableHead>
                <TableHead>Estudiante</TableHead>
                <TableHead>Fecha de Alquiler</TableHead>
                <TableHead>Fecha de Devolución</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rentalHistoryData.map((rental) => (
                <TableRow key={rental.idRenta}>
                  <TableCell className="font-medium">
                    <Link href={`/equipment/${rental.idEquipo}`} className="hover:underline text-primary">
                        {rental.equipmentName}
                    </Link>
                  </TableCell>
                  <TableCell>{rental.studentName}</TableCell>
                  <TableCell>{new Date(rental.fechaRenta).toLocaleDateString()}</TableCell>
                  <TableCell>
                    {rental.fechaDevolucionReal ? new Date(rental.fechaDevolucionReal).toLocaleDateString() : '—'}
                  </TableCell>
                  <TableCell>
                    <Badge variant={rental.fechaDevolucionReal ? 'secondary' : 'default'}>
                      {rental.estado}
                    </Badge>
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
