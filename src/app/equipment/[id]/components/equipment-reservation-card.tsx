'use client';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { EquipmentStatus } from '@/lib/types';
import { Calendar as CalendarIcon } from 'lucide-react';

export function EquipmentReservationCard({ equipmentStatus }: { equipmentStatus: EquipmentStatus }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Reservar Equipo</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <Calendar
          mode="single"
          disabled={(date) => date < new Date() || equipmentStatus === 'Rented'}
          initialFocus
        />
        <Button size="lg" className="mt-4 w-full" disabled={equipmentStatus === 'Rented'}>
          <CalendarIcon className="mr-2 h-4 w-4" />
          {equipmentStatus === 'Available' ? 'Confirmar Reserva' : 'Actualmente Alquilado'}
        </Button>
      </CardContent>
    </Card>
  );
}
