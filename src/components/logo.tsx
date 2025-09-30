import { LogoImage } from './logo-image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group/logo group-data-[collapsible=icon]:justify-center">
      <LogoImage />
      <h1 className={cn("text-xl font-bold font-headline text-foreground group-hover/logo:text-primary transition-colors", "group-data-[collapsible=icon]:hidden")}>
        Equipos Deportivos
      </h1>
    </Link>
  );
}
