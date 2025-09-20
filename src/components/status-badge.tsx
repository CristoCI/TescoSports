import { Badge } from "@/components/ui/badge";
import type { EquipmentStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function StatusBadge({ status, className }: { status: EquipmentStatus, className?: string }) {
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
      {status}
    </Badge>
  );
}
