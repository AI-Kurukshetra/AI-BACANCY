'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { FormField } from '@/components/forms/form-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useNotifications } from '@/hooks/use-notifications';
import { authService } from '@/services/auth.service';

export default function SignupPage() {
  const router = useRouter();
  const { notifyError, notifySuccess } = useNotifications();
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const password = String(formData.get('password'));
    const confirmPassword = String(formData.get('confirmPassword'));

    if (password !== confirmPassword) {
      notifyError('Password mismatch', 'Password and confirmation must match.');
      return;
    }

    setLoading(true);
    try {
      await authService.signup({
        fullName: String(formData.get('fullName')),
        hospitalName: String(formData.get('hospitalName')),
        email: String(formData.get('email')),
        password,
        confirmPassword
      });
      notifySuccess('Account created', 'Your SurgiFlow account has been created.');
      router.push('/auth/login');
    } catch (error) {
      notifyError('Signup failed', error instanceof Error ? error.message : 'Unable to create account.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-2xl">Create Account</CardTitle>
        <CardDescription>Set up access for your hospital surgical team.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
          <FormField htmlFor="fullName" label="Full Name">
            <Input id="fullName" name="fullName" required />
          </FormField>
          <FormField htmlFor="hospitalName" label="Hospital Name">
            <Input id="hospitalName" name="hospitalName" required />
          </FormField>
          <FormField htmlFor="email" label="Email">
            <Input id="email" name="email" type="email" required />
          </FormField>
          <FormField htmlFor="password" label="Password">
            <Input id="password" name="password" type="password" required minLength={8} />
          </FormField>
          <FormField htmlFor="confirmPassword" label="Confirm Password">
            <Input id="confirmPassword" name="confirmPassword" type="password" required minLength={8} />
          </FormField>
          <Button className="w-full" type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Account'}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/auth/login" className="font-medium text-primary hover:underline">
              Login
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
