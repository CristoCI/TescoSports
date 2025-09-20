'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ListCollapse, Shield, LogIn, LogOut, Database } from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';

const menuItems = [
  { href: '/', label: 'Catálogo de Equipos', icon: Home },
  { href: '/history', label: 'Historial de Alquileres', icon: ListCollapse },
  { href: '/admin', label: 'Panel de Administración', icon: Shield },
  { href: '/db-example', label: 'Ejemplo DB', icon: Database },
];

export function MainSidebar() {
  const pathname = usePathname();
  const { isAuthenticated, user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center justify-between">
            <Logo />
            <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))}
                tooltip={{ children: item.label, side: "right", align: "center" }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2 flex flex-col gap-2">
        <SidebarSeparator />
        {isAuthenticated && user ? (
          <div className="flex items-center gap-2 p-2 rounded-md bg-sidebar-accent text-sidebar-accent-foreground group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:justify-center">
            <Avatar className="h-8 w-8 group-data-[collapsible=icon]:h-6 group-data-[collapsible=icon]:w-6">
                <AvatarImage src={`https://avatar.vercel.sh/${user.email}.png`} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col text-sm group-data-[collapsible=icon]:hidden">
                <span className='font-semibold'>{user.name}</span>
                <span className='text-xs text-muted-foreground'>{user.email}</span>
            </div>
          </div>
        ) : null}

        {isAuthenticated ? (
            <Button variant="ghost" className="justify-start gap-2 p-2 h-auto" onClick={handleLogout}>
                <LogOut />
                <span className="group-data-[collapsible=icon]:hidden">Cerrar Sesión</span>
            </Button>
        ) : (
            <Button variant="ghost" asChild className="justify-start gap-2 p-2 h-auto">
                <Link href="/login">
                    <LogIn />
                    <span className="group-data-[collapsible=icon]:hidden">Iniciar Sesión</span>
                </Link>
            </Button>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
