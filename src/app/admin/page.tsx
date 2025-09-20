import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, BrainCircuit, ListOrdered } from 'lucide-react';
import { equipmentData } from '@/lib/data';

export default function AdminDashboardPage() {
  const totalEquipment = equipmentData.length;
  const rentedItems = equipmentData.filter((e) => e.status === 'Rented').length;
  const availableItems = totalEquipment - rentedItems;

  return (
    <main className="container mx-auto px-4 py-8">
      <PageHeader
        title="Admin Dashboard"
        description="Manage inventory and gain insights into equipment usage."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Total Equipment</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{totalEquipment}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Available</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-accent">{availableItems}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Rented</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-muted-foreground">{rentedItems}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BrainCircuit className="text-primary" /> Inventory Intelligence
            </CardTitle>
            <CardDescription>
              Use AI to get suggestions for optimal inventory levels based on usage data.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow" />
          <CardFooter>
            <Button asChild className='w-full'>
              <Link href="/admin/inventory-intelligence">
                Get Suggestions <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ListOrdered className="text-primary" /> Manage Inventory
            </CardTitle>
            <CardDescription>
              View and manage all equipment items in the catalog.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow" />
          <CardFooter>
            <Button variant="outline" disabled className='w-full'>
              Manage Items (Coming Soon)
            </Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
