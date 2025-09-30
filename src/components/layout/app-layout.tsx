'use client';

import { SidebarProvider, SidebarInset, SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { MainSidebar } from '@/components/layout/main-sidebar';

export function AppLayout({ children }: { children: React.ReactNode }) {
  
  return (
    <SidebarProvider>
      <MainSidebar />
      <SidebarInset>
         <div className="p-2 md:hidden fixed top-0 left-0 z-20">
          <SidebarTrigger />
        </div>
        <div className="p-4 pt-12 md:pt-4">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
