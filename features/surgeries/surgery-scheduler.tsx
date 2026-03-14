'use client';

import { useState } from 'react';

import { FormField } from '@/components/forms/form-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useNotifications } from '@/hooks/use-notifications';

export function SurgeryScheduler() {
  const { notifySuccess } = useNotifications();
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    setTimeout(() => {
      notifySuccess('Surgery scheduled', 'The surgical case has been queued for confirmation.');
      setLoading(false);
    }, 600);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Schedule Surgery</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={onSubmit}>
          <FormField htmlFor="procedure" label="Procedure">
            <Input id="procedure" placeholder="Appendectomy" required />
          </FormField>
          <FormField htmlFor="patient" label="Patient">
            <Input id="patient" placeholder="Search patient name" required />
          </FormField>
          <FormField htmlFor="surgeon" label="Assign Surgeon">
            <Input id="surgeon" placeholder="Dr. Name" required />
          </FormField>
          <FormField htmlFor="room" label="Assign Operating Room">
            <Input id="room" placeholder="OR-01" required />
          </FormField>
          <FormField htmlFor="start" label="Start Time">
            <Input id="start" type="datetime-local" required />
          </FormField>
          <FormField htmlFor="end" label="End Time">
            <Input id="end" type="datetime-local" required />
          </FormField>
          <div className="md:col-span-2">
            <Button type="submit" disabled={loading}>
              {loading ? 'Scheduling...' : 'Schedule Surgery'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
