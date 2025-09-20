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
        title="Rental History"
        description="A log of all past and current equipment rentals."
      />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Equipment</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Rental Date</TableHead>
                <TableHead>Return Date</TableHead>
                <TableHead>Status</TableHead>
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
                      {rental.returnDate ? 'Returned' : 'Rented'}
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
