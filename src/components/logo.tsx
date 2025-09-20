import { LogoImage } from './logo-image';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group/logo">
      <LogoImage />
      <h1 className="text-xl font-bold font-headline text-foreground group-hover/logo:text-primary transition-colors">
        Equipos Deportivos
      </h1>
    </Link>
  );
}
