export type EquipmentStatus = 'Available' | 'Rented';

export interface Equipment {
  id: string;
  name: string;
  description: string;
  rules: string[];
  status: EquipmentStatus;
  category: {
    id: string;
    name: string;
  };
  imageId: string;
}

export interface Rental {
  id:string;
  equipmentId: string;
  equipmentName: string;
  studentName: string;
  rentalDate: Date;
  returnDate: Date | null;
}
