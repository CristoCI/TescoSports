import type { Equipment, Rental } from './types';

export const equipmentData: Equipment[] = [
  {
    id: 'bball-01',
    name: 'Basketball',
    description: 'Official size and weight basketball, suitable for indoor and outdoor courts. Great for practice or competitive games.',
    rules: ['Must be returned by the end of the day.', 'For use on campus courts only.', 'Report any damage upon return.'],
    status: 'Available',
    category: 'Ball Sports',
    imageId: '1',
  },
  {
    id: 'fball-01',
    name: 'Football',
    description: 'Regulation size American football. Perfect for a game of catch or a full-on match.',
    rules: ['Must be returned by the end of the day.', 'For use on campus fields only.'],
    status: 'Rented',
    category: 'Field Sports',
    imageId: '2',
  },
  {
    id: 'vball-01',
    name: 'Volleyball',
    description: 'Soft-touch volleyball for beach or indoor play. Lightweight and easy to handle.',
    rules: ['Must be returned by the end of the day.', 'Clean off any sand before returning.'],
    status: 'Available',
    category: 'Ball Sports',
    imageId: '3',
  },
  {
    id: 'traket-01',
    name: 'Tennis Racket',
    description: 'A balanced tennis racket for players of all skill levels. Comes with a protective cover.',
    rules: ['Tennis balls rented separately.', 'Report any broken strings immediately.'],
    status: 'Available',
    category: 'Racket Sports',
    imageId: '4',
  },
  {
    id: 'frisbee-01',
    name: 'Ultimate Frisbee',
    description: '175g official ultimate disc. Stable flight characteristics for long throws.',
    rules: ['Check for cracks or damage before use.'],
    status: 'Rented',
    category: 'Field Sports',
    imageId: '5',
  },
  {
    id: 'yoga-01',
    name: 'Yoga Mat',
    description: 'Thick, non-slip yoga mat for comfort and stability. Includes a carrying strap.',
    rules: ['Wipe down with provided sanitizer after use.', 'Roll up and secure with strap for return.'],
    status: 'Available',
    category: 'Fitness',
    imageId: '6',
  },
];

export const rentalHistoryData: Rental[] = [
  { id: 'r-001', equipmentId: 'fball-01', equipmentName: 'Football', studentName: 'Alex Johnson', rentalDate: new Date('2024-05-10'), returnDate: new Date('2024-05-10') },
  { id: 'r-002', equipmentId: 'traket-01', equipmentName: 'Tennis Racket', studentName: 'Maria Garcia', rentalDate: new Date('2024-05-09'), returnDate: new Date('2024-05-09') },
  { id: 'r-003', equipmentId: 'bball-01', equipmentName: 'Basketball', studentName: 'Sam Lee', rentalDate: new Date('2024-05-09'), returnDate: new Date('2024-05-10') },
  { id: 'r-004', equipmentId: 'frisbee-01', equipmentName: 'Ultimate Frisbee', studentName: 'Chloe Davis', rentalDate: new Date('2024-05-08'), returnDate: new Date('2024-05-08') },
  { id: 'r-005', equipmentId: 'vball-01', equipmentName: 'Volleyball', studentName: 'Ben Carter', rentalDate: new Date('2024-05-07'), returnDate: new Date('2024-05-07') },
];
