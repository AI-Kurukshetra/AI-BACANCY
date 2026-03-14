'use client';

import { useState } from 'react';

import { AppShell } from '@/components/layout/app-shell';
import { FormField } from '@/components/forms/form-field';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useNotifications } from '@/hooks/use-notifications';

export default function SettingsPage() {
  const { notifySuccess } = useNotifications();
  const [open, setOpen] = useState(false);

  return (
    <AppShell title="Settings" subtitle="Organization settings, security controls, and notifications">
      {/* Decorative background elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[10%] left-[20%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute top-[30%] -right-[10%] w-[30%] h-[50%] rounded-full bg-secondary/5 blur-[100px]" />
      </div>

      <div className="grid gap-6 xl:grid-cols-2 relative z-10">
        <form
          className="space-y-6 rounded-2xl border border-border/50 bg-white/60 backdrop-blur-xl p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
          onSubmit={(event) => {
            event.preventDefault();
            notifySuccess('Settings updated', 'Organization preferences were saved.');
          }}
        >
          <h2 className="text-xl font-bold tracking-tight text-[#1E1915] mb-2">Organization Profile</h2>
          <FormField htmlFor="orgName" label="Hospital Name">
            <Input id="orgName" defaultValue="SurgiFlow Medical Center" />
          </FormField>
          <FormField htmlFor="timezone" label="Timezone">
            <Input id="timezone" defaultValue="America/New_York" />
          </FormField>
          <FormField htmlFor="contact" label="Clinical Operations Contact">
            <Input id="contact" defaultValue="ops@surgiflow.io" />
          </FormField>
          <FormField htmlFor="notes" label="Operational Notes">
            <Textarea id="notes" defaultValue="Escalate delays over 20 minutes to OR coordinator." />
          </FormField>
          <Button type="submit" className="w-full sm:w-auto shadow-lg shadow-primary/20 rounded-xl mt-4">Save Changes</Button>
        </form>

        <div className="space-y-6 rounded-2xl border border-border/50 bg-white/60 backdrop-blur-xl p-8 shadow-sm hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold tracking-tight text-[#1E1915] mb-2">Security Controls</h2>
          <p className="text-sm text-muted-foreground">
            Configure role-based access policies and audit retention for perioperative workflows.
          </p>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="rounded-xl bg-white/50 backdrop-blur-sm border-border/60 hover:bg-white transition-colors">Review Access Policy</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold tracking-tight text-[#1E1915]">Role-based Access Policy</DialogTitle>
                <DialogDescription>
                  Surgeons and nurses can view assigned cases. Coordinators and admins can modify schedules and room assignments.
                </DialogDescription>
              </DialogHeader>
              <Button
                onClick={() => {
                  setOpen(false);
                  notifySuccess('Policy acknowledged', 'You have confirmed the access rules.');
                }}
                className="mt-4 rounded-xl shadow-md w-full sm:w-auto"
              >
                Acknowledge & Close
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </AppShell>
  );
}
