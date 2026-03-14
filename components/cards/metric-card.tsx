import { ArrowUpRight } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type MetricCardProps = {
  label: string;
  value: string;
  delta?: string;
  icon?: React.ReactNode;
};

export function MetricCard({ label, value, delta, icon }: MetricCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        {icon ? <div className="text-primary">{icon}</div> : null}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-semibold tracking-tight">{value}</div>
        {delta ? (
          <p className="mt-2 inline-flex items-center gap-1 text-xs text-success">
            <ArrowUpRight className="h-3 w-3" />
            {delta}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
