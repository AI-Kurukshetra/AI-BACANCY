import { AppShell } from '@/components/layout/app-shell';
import { SurgeryBoard } from '@/features/surgeries/surgery-board';
import { SurgeryScheduler } from '@/features/surgeries/surgery-scheduler';
import { surgeriesData } from '@/lib/view-data';

export default function SurgeriesPage() {
  return (
    <AppShell title="Surgery Management" subtitle="Schedule, assign teams, and track case progress">
      <div className="space-y-4">
        <SurgeryScheduler />
        <SurgeryBoard surgeries={surgeriesData} />
      </div>
    </AppShell>
  );
}
