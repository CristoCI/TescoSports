import { PageHeader } from '@/components/page-header';
import { rentalHistoryData } from '@/lib/data';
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

export default function RentalHistoryPage() {
  return (
    <main className="container mx-auto px-4 py-8">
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
                <TableRow key={rental.id}>
                  <TableCell className="font-medium">
                    <Link href={`/equipment/${rental.equipmentId}`} className="hover:underline text-primary">
                        {rental.equipmentName}
                    </Link>
                  </TableCell>
                  <TableCell>{rental.studentName}</TableCell>
                  <TableCell>{rental.rentalDate.toLocaleDateString()}</TableCell>
                  <TableCell>
                    {rental.returnDate ? rental.returnDate.toLocaleDateString() : '—'}
                  </TableCell>
                  <TableCell>
                    <Badge variant={rental.returnDate ? 'secondary' : 'default'}>
                      {rental.returnDate ? 'Devuelto' : 'Alquilado'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}
