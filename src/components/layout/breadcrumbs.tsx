'use client';

import React, { Fragment } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Home, ChevronRight } from 'lucide-react';
import { useEquipmentStore } from '@/hooks/use-equipment-store';

const breadcrumbNameMap: { [key: string]: string } = {
  '/': 'Catálogo',
  '/history': 'Historial de Alquileres',
  '/admin': 'Panel de Administración',
  '/admin/inventory-intelligence': 'Inteligencia de Inventario',
  '/db-example': 'Ejemplo DB',
};

const getCategoryName = (id: string) => {
  const decodedId = decodeURIComponent(id);
  // Transforma el id de la URL (ej. 'futbol-soccer') a un nombre legible (ej. 'Futbol Soccer')
  return decodedId
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};


export function Breadcrumbs() {
  const pathname = usePathname();
  const { equipment } = useEquipmentStore();
  const pathSegments = pathname.split('/').filter(segment => segment);

  const getSegmentName = (segment: string, index: number) => {
    const fullPath = `/${pathSegments.slice(0, index + 1).join('/')}`;
    
    if (breadcrumbNameMap[fullPath]) {
      return breadcrumbNameMap[fullPath];
    }
    
    if (pathSegments[index - 1] === 'category') {
      return getCategoryName(segment);
    }

    if (pathSegments[index - 1] === 'equipment') {
      // Intentar obtener el nombre del equipo desde el store
      const currentEquipment = equipment.find(e => e.idEquipo === segment);
      if (currentEquipment) {
        return currentEquipment.nombre;
      }
      return segment; // fallback al ID
    }
    
    return segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
  };

  const getSegmentHref = (index: number) => {
    return `/${pathSegments.slice(0, index + 1).join('/')}`;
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
          // No mostrar 'category' o 'equipment' como segmentos de texto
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
