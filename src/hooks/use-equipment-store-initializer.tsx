'use client';

import { useRef } from 'react';
import { useEquipmentStore } from './use-equipment-store';
import type { Equipment } from '@/lib/types';

export function EquipmentStoreInitializer({ equipment }: { equipment: Equipment[] }) {
  const initialized = useRef(false);
  if (!initialized.current) {
    useEquipmentStore.setState({ equipment });
    initialized.current = true;
  }
  return null;
}
