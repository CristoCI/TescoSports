import { getEquipmentData } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PlusCircle } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import Image from "next/image";
import { UpsertEquipmentSheet } from "./components/upsert-equipment-sheet";
import { EquipmentActions } from "./components/equipment-actions";

export default async function InventoryManagementPage() {
  const equipment = await getEquipmentData();

  return (
    <>
      <PageHeader
        title="Gestión de Inventario"
        description="Ver, añadir, editar y eliminar artículos de equipo en el catálogo."
      >
        <UpsertEquipmentSheet>
          <Button>
            <PlusCircle className="mr-2" />
            Añadir Equipo
          </Button>
        </UpsertEquipmentSheet>
      </PageHeader>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  <span className="sr-only">Imagen</span>
                </TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead className="hidden md:table-cell">En Stock</TableHead>
                <TableHead>
                  <span className="sr-only">Acciones</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {equipment.map((item) => (
                <TableRow key={item.idEquipo}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt={item.nombre}
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={item.foto || "/placeholder.svg"}
                      width="64"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{item.nombre}</TableCell>
                  <TableCell>
                    <StatusBadge status={item.estado} />
                  </TableCell>
                  <TableCell>{item.categoria}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    {item.cantidadDisponible} / {item.cantidadTotal}
                  </TableCell>
                  <TableCell>
                    <EquipmentActions equipment={item} />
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
