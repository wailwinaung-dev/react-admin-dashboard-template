import * as React from 'react';
import {
  LayoutDashboard, // Was IconDashboard
  Settings, // Was IconSettingsCog
  ChartNoAxesColumn,
  List,
  ShipWheel,
  Workflow,
} from 'lucide-react';

import { NavUser } from './nav-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { NavMain } from './nav-main';
import { PERMISSIONS } from '@/config/permissions';
const menuData = [
  {
    title: 'Dashboard',
    url: '',
    icon: LayoutDashboard,
  },
  
  {
    title: 'Setup',
    url: 'setup',
    icon: Settings,
    permission: PERMISSIONS.menu.setup,
    items: [
      {
        title: 'Users',
        url: 'users',
        permission: PERMISSIONS.user.read,
      },
      {
        title: 'Roles',
        url: 'roles',
        permission: PERMISSIONS.role.read,
      },
      {
        title: 'Permissions',
        url: 'permissions',
        permission: PERMISSIONS.permission.read,
      },
      
    ],
  },
  
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offExamples" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:p-1.5!"
            >
              <a href="#">
                {/* Updated logo icon */}
                <ChartNoAxesColumn size={24} className="inline-block mr-2" />
                <span className="text-base font-semibold">
                  Remittance Operation System
                </span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={menuData} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
