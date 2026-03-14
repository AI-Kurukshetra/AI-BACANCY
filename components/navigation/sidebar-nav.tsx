'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Activity,
  BedDouble,
  ClipboardList,
  Boxes,
  LayoutDashboard,
  Settings,
  Stethoscope,
  UserSquare2,
  Users2
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/app-store';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/patients', label: 'Patients', icon: UserSquare2 },
  { href: '/surgeries', label: 'Surgeries', icon: ClipboardList },
  { href: '/operating-rooms', label: 'Operating Rooms', icon: BedDouble },
  { href: '/staff', label: 'Staff', icon: Users2 },
  { href: '/analytics', label: 'Analytics', icon: Activity },
  { href: '/inventory', label: 'Inventory', icon: Boxes },
  { href: '/settings', label: 'Settings', icon: Settings }
];

export function SidebarNav() {
  const pathname = usePathname();
  const { sidebarCollapsed } = useAppStore();

  return (
    <aside
      className={cn(
        'sticky top-6 hidden h-[calc(100vh-3rem)] self-start rounded-[28px] border border-border bg-white px-3 py-4 lg:block',
        sidebarCollapsed ? 'w-[88px]' : 'w-[260px]'
      )}
    >
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="rounded-2xl bg-primary p-2 text-primary-foreground">
          <Stethoscope className="h-5 w-5" />
        </div>
        {!sidebarCollapsed ? <span className="text-lg font-semibold text-foreground">SurgiFlow</span> : null}
      </div>

      {!sidebarCollapsed ? (
        <div className="mb-6 rounded-[22px] border border-border bg-muted px-3 py-3">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Today</p>
          <p className="mt-2 text-sm font-semibold text-foreground">12 rooms active</p>
          <p className="text-xs text-muted-foreground">3 cases in recovery</p>
        </div>
      ) : null}

      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href as any}
              className={cn(
                'flex items-center gap-3 rounded-full px-3 py-2 text-sm transition-colors',
                active
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon className="h-4 w-4" />
              {!sidebarCollapsed ? <span>{item.label}</span> : null}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
