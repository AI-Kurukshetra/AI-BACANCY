import { Activity, Clock3, TrendingUp, Users } from 'lucide-react';

import { MetricCard } from '@/components/cards/metric-card';
import { ORUtilizationChart } from '@/components/charts/or-utilization-chart';
import { OutcomesChart } from '@/components/charts/outcomes-chart';

export function AnalyticsOverview() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="OR Utilization" value="83%" delta="+4.2% this week" icon={<Activity className="h-4 w-4" />} />
        <MetricCard label="Avg Procedure Time" value="94 min" delta="-6 min vs baseline" icon={<Clock3 className="h-4 w-4" />} />
        <MetricCard label="Surgical Outcomes" value="97.4%" delta="+1.1% this quarter" icon={<TrendingUp className="h-4 w-4" />} />
        <MetricCard label="Staff Efficiency" value="89%" delta="+3.4% month-over-month" icon={<Users className="h-4 w-4" />} />
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <ORUtilizationChart />
        <OutcomesChart />
      </div>
    </div>
  );
}
