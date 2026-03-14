import { SidebarNav } from '@/components/navigation/sidebar-nav';
import { AppHeader } from '@/components/layout/app-header';

type AppShellProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export function AppShell({ title, subtitle, children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-[1440px] gap-8 px-6 py-8 lg:px-10">
        <SidebarNav />
        <div className="flex min-h-screen flex-1 flex-col gap-4">
          <AppHeader />
          <main className="flex-1 space-y-8 rounded-[32px] border border-border bg-white/80 px-8 py-8 backdrop-blur">
            <div className="space-y-1">
              <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
              {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
            </div>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
