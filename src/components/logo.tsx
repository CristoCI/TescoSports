import { Dumbbell } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group/logo">
      <Dumbbell className="h-8 w-8 text-primary group-hover/logo:animate-pulse" />
      <h1 className="text-xl font-bold font-headline text-foreground group-hover/logo:text-primary transition-colors">
        TescoSports
      </h1>
    </Link>
  );
}
