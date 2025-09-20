import { Badge } from "@/components/ui/badge";
import type { EquipmentStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function StatusBadge({ status, className }: { status: EquipmentStatus, className?: string }) {
  const translatedStatus = status === 'Available' ? 'Disponible' : status === 'Rented' ? 'Alquilado' : status;
  return (
    <Badge
      className={cn(
        "capitalize border-transparent",
        status === 'Available'
          ? "bg-accent text-accent-foreground"
          : "bg-muted text-muted-foreground",
        className
      )}
    >
      {translatedStatus}
    </Badge>
  );
}
