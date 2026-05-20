import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock, LogIn, Mail } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const initialFormState = {
  email: '',
  password: '',
};

export default function Login() {
  const navigate = useNavigate();
  const { login, isAuthenticated, isLoadingAuth, devCredentials } = useAuth();
  const [formData, setFormData] = useState(initialFormState);
  const [loginError, setLoginError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoginError('');

    const result = await login(formData);

    if (result?.success) {
      navigate('/', { replace: true });
      return;
    }

    setLoginError(result?.error ?? 'Unable to sign in. Please try again.');
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-background p-4">
    <Card className="w-full max-w-md border-border/70 bg-card/95 shadow-xl backdrop-blur">
      <CardHeader className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar text-sidebar-foreground">
            <span className="text-sm font-semibold">SD</span>
          </div>
          <div>
            <p className="font-display text-lg leading-none">Sagar Decorative</p>
            <p className="text-xs text-muted-foreground">Admin Panel</p>
          </div>
        </div>
        <CardTitle className="font-display text-2xl">Welcome back</CardTitle>
        <CardDescription>
          Sign in to continue managing your admin panel.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                className="pl-10"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                className="pl-10"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          {loginError && (
            <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {loginError}
            </p>
          )}

          <Button type="submit" className="h-10 w-full" disabled={isLoadingAuth}>
            {isLoadingAuth ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground" />
                Signing in...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <LogIn className="h-4 w-4" />
                Login
              </span>
            )}
          </Button>
        </form>

        <div className="mt-5 rounded-md border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
          <p className="font-medium text-foreground">Demo Credentials</p>
          <p>Email: {devCredentials.email}</p>
          <p>Password: {devCredentials.password}</p>
        </div>
      </CardContent>
    </Card>
  </div>
);
}