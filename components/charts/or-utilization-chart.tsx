'use client';

import { ResponsiveContainer, AreaChart, Area, Tooltip, CartesianGrid, XAxis, YAxis } from 'recharts';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const data = [
  { day: 'Mon', utilization: 72 },
  { day: 'Tue', utilization: 68 },
  { day: 'Wed', utilization: 75 },
  { day: 'Thu', utilization: 79 },
  { day: 'Fri', utilization: 83 },
  { day: 'Sat', utilization: 65 },
  { day: 'Sun', utilization: 61 }
];

export function ORUtilizationChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Operating Room Utilization</CardTitle>
      </CardHeader>
      <CardContent className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid stroke="#EAF0F6" strokeDasharray="3 3" />
            <XAxis dataKey="day" stroke="#536273" />
            <YAxis stroke="#536273" />
            <Tooltip />
            <Area type="monotone" dataKey="utilization" stroke="#1E6FD9" fill="#4F9DFF" fillOpacity={0.2} />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
