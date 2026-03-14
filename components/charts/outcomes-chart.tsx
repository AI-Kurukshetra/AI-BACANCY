'use client';

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const data = [
  { month: 'Jan', onTime: 91, delayed: 9 },
  { month: 'Feb', onTime: 90, delayed: 10 },
  { month: 'Mar', onTime: 92, delayed: 8 },
  { month: 'Apr', onTime: 94, delayed: 6 },
  { month: 'May', onTime: 93, delayed: 7 },
  { month: 'Jun', onTime: 95, delayed: 5 }
];

export function OutcomesChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Surgical Outcome Timeliness</CardTitle>
      </CardHeader>
      <CardContent className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid stroke="#EAF0F6" strokeDasharray="3 3" />
            <XAxis dataKey="month" stroke="#536273" />
            <YAxis stroke="#536273" />
            <Tooltip />
            <Bar dataKey="onTime" fill="#2ECC71" radius={[6, 6, 0, 0]} />
            <Bar dataKey="delayed" fill="#E53935" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
