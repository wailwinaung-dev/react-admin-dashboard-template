import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem
} from '@/components/ui/sidebar';
import { Link, useLocation } from 'react-router';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from '../../components/ui/collapsible';
import { ChevronRight, type LucideIcon } from 'lucide-react';
import { useRBACStore } from '@/stores/rbac-store';
interface Item {
  title: string;
  url: string;
  icon?: LucideIcon;
  permission?: string;
  items?: { title: string; url: string; permission?: string }[];
}
interface NavMainProps {
  items: Item[];
}
export function NavMain({ items }: NavMainProps) {
  const location = useLocation();
  // Filter items based on permissions
  const can = useRBACStore((state) => state.can);

const filteredItems = items.filter((item) => {
  // No permission required → show
  if (!item.permission) return true;

  // Check permission
  return can(item.permission);
});
  // const filteredItems = items.filter((item) => {
  //   // If item has no permission requirement, always show
  //   if (!item.permission) return true;

  //   // Check if user has the required permission
  //   return true; // --- IGNORE ---
  // });

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {filteredItems.map((item) => {
            const isActive =
              item.url === ''
                ? location.pathname === '/'
                : location.pathname.startsWith(`/${item.url}`);

            if (item.items) {
              return (
                <CollapsibleSidebarMenuItem
                  key={item.title}
                  item={item}
                />
              );
            }

            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild isActive={isActive}>
                  <Link to={item.url}>
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
        {/* <SidebarMenu>
          {filteredItems.map((item) => {
            const isActive =
              item.url === ''
                ? location.pathname === '/' // root path
                : location.pathname.startsWith(`/${item.url}`);
            if (item.items) {
              return (
                <CollapsibleSidebarMenuItem key={item.title} item={item} />
              );
            }
            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild isActive={isActive}>
                  <Link to={item.url}>
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu> */}
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

function CollapsibleSidebarMenuItem({ item }: { item: Item }) {
  const location = useLocation();
  const isOpen = location.pathname.startsWith(`/${item.url}`);
  // Filter sub-items based on permissions
  const can = useRBACStore((state) => state.can);

const filteredSubItems = item.items?.filter((subItem) => {
  if (!subItem.permission) return true;
  return can(subItem.permission);
});
  // const filteredSubItems = item.items?.filter((subItem) => {
  //   // If sub-item has no permission requirement, always show
  //   if (!subItem.permission) return true;

  //   // Check if user has the required permission
  //   return true; // --- IGNORE ---
  // });

  // Don't render collapsible menu if there are no visible sub-items
  if (!filteredSubItems || filteredSubItems.length === 0) {
    return null;
  }
  return (
    <Collapsible asChild className="group/collapsible" defaultOpen={isOpen}>
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton
            tooltip={item.title}
            className={
              isOpen
                ? 'text-sidebar-primary font-normal'
                : 'text-sidebar-foreground hover:text-sidebar-primary'
            }
          >
            {item.icon && <item.icon />}
            <span>{item.title}</span>
            <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {filteredSubItems?.map((subItem) => {
              const isSubActive = location.pathname.startsWith(
                `/${item.url}/${subItem.url}`
              );
              return (
                <SidebarMenuSubItem key={subItem.title}>
                  <SidebarMenuSubButton
                    asChild
                    className={
                      isSubActive
                        ? 'font-normal text-sidebar-primary-foreground bg-accent'
                        : 'text-sidebar-foreground hover:text-sidebar-accent-foreground'
                    }
                  >
                    <Link to={`${item.url}/${subItem.url}`}>
                      {subItem.title}
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              );
            })}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}
