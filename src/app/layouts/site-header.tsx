import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Link, useLocation } from 'react-router';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../../components/ui/breadcrumb';
import React from 'react';
import { LogOut } from 'lucide-react';
import { ModeToggle } from './mode-toggle';
import { useAuthStore } from '@/stores/auth-store';

// 1. Define paths that should NOT be clickable
const nonClickable = new Set(['setup']); // Add more as needed

// 2. Smart Formatting Function
const formatLabel = (segment: string) => {
  // Check if it looks like a UUID (long alphanumeric string)
  const isUUID = /^[0-9a-fA-F-]{12,}$/.test(segment);

  if (isUUID) {
    // Return just the first 8 characters + ellipsis
    return segment.substring(0, 8).toUpperCase() + '...';
  }

  // Standard formatting for words (e.g. "assign-permissions" -> "ASSIGN PERMISSIONS")
  return segment.replace(/-/g, ' ').toUpperCase();
};

export function SiteHeader() {
  const logout = useAuthStore((state) => state.logout);
  const location = useLocation();
  const paths = location.pathname.split('/').filter(Boolean);

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">DASHBOARD</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>

            {paths.map((segment, index) => {
              const key = '/' + paths.slice(0, index + 1).join('/');
              const isLast = index === paths.length - 1;

              // Check if this segment is a UUID to disable clicking
              const isUUID = /^[0-9a-fA-F-]{12,}$/.test(segment);
              const shouldDisable = nonClickable.has(segment) || isUUID;

              return (
                <React.Fragment key={key}>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    {isLast ? (
                      <BreadcrumbPage>{formatLabel(segment)}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink asChild>
                        {shouldDisable ? (
                          // Render non-clickable span for UUIDs or 'setup'
                          <span className="font-normal text-foreground">
                            {formatLabel(segment)}
                          </span>
                        ) : (
                          <Link to={key}>{formatLabel(segment)}</Link>
                        )}
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>

        <div className="ml-auto flex items-center gap-2">
          <ModeToggle />
          <Button
            variant="ghost"
            size="sm"
            className="hidden sm:flex"
            onClick={logout}
          >
            Logout <LogOut />
          </Button>
        </div>
      </div>
    </header>
  );
}
