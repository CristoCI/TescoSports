import { Badge } from "@/components/ui/badge";
import type { EquipmentStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function StatusBadge({ status, className }: { status: EquipmentStatus, className?: string }) {
  const statusMap: Record<EquipmentStatus, { label: string, className: string }> = {
    'Available': { label: 'Disponible', className: 'bg-accent text-accent-foreground' },
    'Rented': { label: 'Alquilado', className: 'bg-muted text-muted-foreground' },
    'In-Repair': { label: 'En Reparación', className: 'bg-destructive text-destructive-foreground' }
  };

  const currentStatus = statusMap[status] || { label: status, className: 'bg-muted text-muted-foreground' };
  
  return (
    <Badge
      className={cn(
        "capitalize border-transparent",
        currentStatus.className,
        className
      )}
    >
      {currentStatus.label}
    </Badge>
  );
}
