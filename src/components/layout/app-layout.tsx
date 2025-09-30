'use client';

import { SidebarProvider, SidebarInset, SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { MainSidebar } from '@/components/layout/main-sidebar';
import { Breadcrumbs } from './breadcrumbs';

export function AppLayout({ children }: { children: React.ReactNode }) {
  
  return (
    <SidebarProvider>
      <MainSidebar />
      <SidebarInset>
        <header className="flex items-center gap-2 border-b bg-background/50 backdrop-blur-sm p-2 sticky top-0 z-10">
          <div className="md:hidden">
            <SidebarTrigger />
          </div>
          <Breadcrumbs />
        </header>
        <div className="p-4">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
