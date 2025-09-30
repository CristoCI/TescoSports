'use client';

import React, { Fragment } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Home, ChevronRight } from 'lucide-react';
import { equipmentData } from '@/lib/data';

const breadcrumbNameMap: { [key: string]: string } = {
  '/': 'Catálogo',
  '/history': 'Historial de Alquileres',
  '/admin': 'Panel de Administración',
  '/admin/inventory-intelligence': 'Inteligencia de Inventario',
  '/db-example': 'Ejemplo DB',
};

const getCategoryName = (id: string) => {
  const equipment = equipmentData.find(e => e.category.id === id);
  return equipment?.category.name || id;
};

const getEquipmentName = (id: string) => {
  const equipment = equipmentData.find(e => e.id === id);
  return equipment?.name || id;
};

export function Breadcrumbs() {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter(segment => segment);

  const breadcrumbSegments = pathSegments.filter(segment => segment !== 'category' && segment !== 'equipment');

  const getSegmentName = (segment: string, index: number) => {
    const originalSegments = pathname.split('/').filter(Boolean);
    const originalPath = `/${originalSegments.slice(0, index + 1).join('/')}`;

    if (breadcrumbNameMap[originalPath]) {
      return breadcrumbNameMap[originalPath];
    }
    
    // Check if the previous original segment was 'category'
    if (originalSegments[index-1] === 'category') {
      return getCategoryName(segment);
    }

    // Check if the previous original segment was 'equipment'
    if (originalSegments[index-1] === 'equipment') {
      return getEquipmentName(segment);
    }
    
    return segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
  };

  const getSegmentHref = (index: number) => {
    const originalSegments = pathname.split('/').filter(Boolean);
    return `/${originalSegments.slice(0, index + 1).join('/')}`;
  }


  return (
    <nav aria-label="Breadcrumb" className="flex items-center text-sm font-medium text-foreground">
      <ol className="flex items-center space-x-1.5">
        <li>
          <Link href="/" className="text-muted-foreground hover:text-primary">
            <Home className="h-4 w-4" />
            <span className="sr-only">Inicio</span>
          </Link>
        </li>
        {pathSegments.map((segment, index) => {
          if (segment === 'category' || segment === 'equipment') {
            return null;
          }

          const href = getSegmentHref(index);
          const isLast = index === pathSegments.length - 1;
          const name = getSegmentName(segment, index);

          return (
            <Fragment key={href}>
              <li className="flex items-center">
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </li>
              <li>
                <Link
                  href={href}
                  className={isLast ? 'text-foreground' : 'text-muted-foreground hover:text-primary'}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {name}
                </Link>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
