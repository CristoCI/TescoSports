'use client';

import { create } from 'zustand';
import type { Equipment } from '@/lib/types';

interface EquipmentState {
  equipment: Equipment[];
  setEquipment: (equipment: Equipment[]) => void;
}

export const useEquipmentStore = create<EquipmentState>((set) => ({
  equipment: [],
  setEquipment: (equipment) => set({ equipment }),
}));
