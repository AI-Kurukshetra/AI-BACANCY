import { AppShell } from '@/components/layout/app-shell';
import { AnalyticsOverview } from '@/features/analytics/analytics-overview';

export default function AnalyticsPage() {
  return (
    <AppShell title="Analytics" subtitle="Operational and clinical performance intelligence">
      <AnalyticsOverview />
    </AppShell>
  );
}
