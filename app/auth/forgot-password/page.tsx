'use client';

import Link from 'next/link';
import { useState } from 'react';

import { FormField } from '@/components/forms/form-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useNotifications } from '@/hooks/use-notifications';
import { authService } from '@/services/auth.service';

export default function ForgotPasswordPage() {
  const { notifyError, notifySuccess } = useNotifications();
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setLoading(true);
    try {
      await authService.forgotPassword(String(formData.get('email')));
      notifySuccess('Reset link sent', 'Check your email for password reset instructions.');
    } catch (error) {
      notifyError('Reset request failed', error instanceof Error ? error.message : 'Unable to process request.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-2xl">Forgot Password</CardTitle>
        <CardDescription>Enter your email to receive a reset link.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
          <FormField htmlFor="email" label="Email">
            <Input id="email" name="email" type="email" required />
          </FormField>
          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send reset link'}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            <Link href="/auth/login" className="font-medium text-primary hover:underline">
              Back to login
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
