import { cn } from "@/lib/utils";

interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
}

export function PageHeader({ title, description, className, ...props }: PageHeaderProps) {
  return (
    <header className={cn("space-y-2 mb-8", className)} {...props}>
      <h1 className="text-3xl font-bold tracking-tight font-headline">{title}</h1>
      {description && <p className="text-lg text-muted-foreground">{description}</p>}
    </header>
  );
}
