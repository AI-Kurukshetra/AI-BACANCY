'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { FormField } from '@/components/forms/form-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useNotifications } from '@/hooks/use-notifications';
import { authService } from '@/services/auth.service';

export default function LoginPage() {
  const { notifyError, notifySuccess } = useNotifications();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setLoading(true);
    try {
      await authService.login({
        email: String(formData.get('email')),
        password: String(formData.get('password'))
      });
      notifySuccess('Login successful', 'You are signed in to SurgiFlow.');
      router.push('/dashboard');
    } catch (error) {
      notifyError('Login failed', error instanceof Error ? error.message : 'Unable to authenticate.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-2xl">Login</CardTitle>
        <CardDescription>Access your perioperative operations workspace.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
          <FormField htmlFor="email" label="Email">
            <Input id="email" name="email" type="email" required />
          </FormField>
          <FormField htmlFor="password" label="Password">
            <Input id="password" name="password" type="password" required />
          </FormField>
          <div className="flex items-center justify-between text-sm">
            <label className="inline-flex items-center gap-2 text-muted-foreground">
              <input type="checkbox" className="h-4 w-4 rounded border-border" />
              Remember me
            </label>
            <Link href="/auth/forgot-password" className="text-primary hover:underline">
              Forgot password
            </Link>
          </div>
          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            New to SurgiFlow?{' '}
            <Link href="/auth/signup" className="font-medium text-primary hover:underline">
              Create account
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
