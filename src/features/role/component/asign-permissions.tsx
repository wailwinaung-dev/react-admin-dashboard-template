import { useState, useMemo, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox'; // Assuming you have this
import {
  SearchIcon,
  SaveIcon,
  RotateCcwIcon,
  FilterIcon,
  CheckCheckIcon,
} from 'lucide-react';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from '@/components/ui/item';
import { ThreeDot } from 'react-loading-indicators';
import type { ICheckedPermission, IRoleCheckedPermissions } from '@/types';

interface RoleWithPermissionsProps {
  role: IRoleCheckedPermissions;
  onSubmit: (permissionIds: string[]) => Promise<void>;
  isSubmitting: boolean;
}

// 1. Fixed Typo in Name
function AssignPermissions({
  role,
  onSubmit,
  isSubmitting,
}: RoleWithPermissionsProps) {
  // Initialize state
  const [permissions, setPermissions] = useState<ICheckedPermission[]>(
    role.permissions,
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<
    'all' | 'enabled' | 'disabled'
  >('all');
  const [selectedResources, setSelectedResources] = useState<Set<string>>(
    new Set(),
  );

  // 2. Fixed: Sync state when prop updates (e.g. after refetch)
  useEffect(() => {
    setPermissions(role.permissions);
  }, [role]);

  // Derived State
  const resources = useMemo(
    () => Array.from(new Set(role?.permissions.map((p) => p.module))).sort(),
    [role.permissions],
  );

  const filteredPermissions = useMemo(
    () =>
      permissions.filter((p) => {
        const matchesSearch =
          p.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.module.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (p.description || '')
            .toLowerCase()
            .includes(searchQuery.toLowerCase()); // Added description search

        const matchesStatus =
          filterStatus === 'all' ||
          (filterStatus === 'enabled' && p.checked) ||
          (filterStatus === 'disabled' && !p.checked);

        const matchesResource =
          selectedResources.size === 0 || selectedResources.has(p.module);

        return matchesSearch && matchesStatus && matchesResource;
      }),
    [permissions, searchQuery, filterStatus, selectedResources],
  );

  // 3. Optimization: Better "Has Changes" detection
  const hasChanges = useMemo(() => {
    const original = new Set(
      role.permissions.filter((p) => p.checked).map((p) => p.id),
    );
    const current = new Set(
      permissions.filter((p) => p.checked).map((p) => p.id),
    );

    if (original.size !== current.size) return true;
    return [...current].some((id) => !original.has(id));
  }, [permissions, role.permissions]);

  const enabledCount = permissions.filter((p) => p.checked).length;

  // Handlers
  const handleToggle = (permissionId: string) => {
    setPermissions((prev) =>
      prev.map((p) =>
        p.id === permissionId ? { ...p, checked: !p.checked } : p,
      ),
    );
  };

  const toggleResource = (resource: string) => {
    setSelectedResources((prev) => {
      const next = new Set(prev);
      if (next.has(resource)) next.delete(resource);
      else next.add(resource);
      return next;
    });
  };

  // New Feature: Select All currently filtered items
  const handleToggleVisible = () => {
    const visibleIds = new Set(filteredPermissions.map((p) => p.id));
    const allVisibleChecked = filteredPermissions.every((p) => p.checked);

    setPermissions((prev) =>
      prev.map((p) => {
        if (visibleIds.has(p.id)) {
          return { ...p, checked: !allVisibleChecked };
        }
        return p;
      }),
    );
  };

  const handleSave = () => {
    const permissionIds = permissions.filter((p) => p.checked).map((p) => p.id);
    onSubmit(permissionIds);
  };

  const handleReset = () => setPermissions(role.permissions);

  return (
    <div className="space-y-6 h-full flex flex-col overflow-y-auto overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-2xl font-semibold tracking-tight">
              {role?.name || 'Role Permissions'}
            </h2>
            <Badge variant="secondary" className="px-2">
              {enabledCount} / {role?.permissions.length} Active
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{role?.description}</p>
        </div>
        <div className="flex items-center gap-2">
          {hasChanges && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="text-muted-foreground"
            >
              <RotateCcwIcon className="w-4 h-4 mr-2" />
              Reset
            </Button>
          )}
          <Button
            size="sm"
            onClick={handleSave}
            disabled={!hasChanges || isSubmitting}
          >
            {isSubmitting ? (
              <ThreeDot color="#fff" style={{ fontSize: '8px' }} />
            ) : (
              <SaveIcon className="w-4 h-4 mr-2" />
            )}
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="space-y-4 bg-muted/30 p-4 border">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search permissions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background"
            />
          </div>
          {/* Quick Action: Select All Visible */}
          {filteredPermissions.length > 0 && (
            <Button
              variant="outline"
              onClick={handleToggleVisible}
              className="whitespace-nowrap"
            >
              <CheckCheckIcon className="w-4 h-4 mr-2" />
              Toggle Visible
            </Button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 pr-2 border-r mr-2">
            <FilterIcon className="w-4 h-4 text-muted-foreground mr-1" />
            <span className="text-xs font-medium text-muted-foreground">
              STATUS
            </span>
          </div>

          {(['all', 'enabled', 'disabled'] as const).map((status) => (
            <Badge
              key={status}
              variant={filterStatus === status ? 'default' : 'outline'}
              className="cursor-pointer capitalize hover:bg-primary/90"
              onClick={() => setFilterStatus(status)}
            >
              {status}
            </Badge>
          ))}

          <div className="w-px h-4 bg-border mx-2" />

          <span className="text-xs font-medium text-muted-foreground mr-1">
            MODULES
          </span>
          {resources.map((resource) => (
            <Badge
              key={resource}
              variant={
                selectedResources.has(resource) ? 'secondary' : 'outline'
              }
              className={`cursor-pointer capitalize ${
                selectedResources.has(resource)
                  ? 'bg-purple-100 text-purple-900 hover:bg-purple-200 border-purple-200'
                  : ''
              }`}
              onClick={() => toggleResource(resource)}
            >
              {resource}
            </Badge>
          ))}
        </div>
      </div>

      {/* Grid List */}
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredPermissions.length > 0 ? (
          filteredPermissions.map((perm) => (
            <Item
              key={perm.id}
              variant="outline"
              // Add simple conditional styling if checked
              className={perm.checked ? 'border-primary/50 bg-primary/5' : ''}
            >
              <ItemContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <ItemTitle className="text-sm font-medium leading-none">
                      {perm.action}
                      <span className="font-semibold text-primary/80 uppercase text-[10px] border p-1">
                        {perm.module}
                      </span>
                    </ItemTitle>
                    <ItemDescription className="text-xs text-muted-foreground line-clamp-2">
                      {perm.description}
                    </ItemDescription>
                  </div>
                  <ItemActions>
                    {/* Replaced raw input with Checkbox component if available, else styled input */}
                    <Checkbox
                      checked={perm.checked}
                      onCheckedChange={() => handleToggle(perm.id)}
                    />
                  </ItemActions>
                </div>
              </ItemContent>
            </Item>
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-12 text-center border-2 border-dashed bg-muted/10">
            <FilterIcon className="w-10 h-10 text-muted-foreground/20 mb-3" />
            <p className="text-muted-foreground font-medium">
              No permissions found
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Try adjusting your search or filters
            </p>
            <Button
              variant="link"
              onClick={() => {
                setSearchQuery('');
                setFilterStatus('all');
                setSelectedResources(new Set());
              }}
              className="mt-2"
            >
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AssignPermissions;
