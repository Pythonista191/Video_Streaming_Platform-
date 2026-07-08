import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SignupForm } from '@/features/auth/components/SignupForm';
import { useAuth } from '@/context/AuthContext';

export function SignupPage() {
  const navigate = useNavigate();
  const { setAuthenticated, setToken } = useAuth();
  const [message, setMessage] = useState<string | null>(null);

  const handleSuccess = (token?: string) => {
    setAuthenticated(true);
    setToken(token ?? null);
    setMessage('Welcome aboard.');
    navigate('/');
  };

  return (
    <section className="space-y-4">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Create account</h1>
        <p className="text-sm text-muted-foreground">Create a workspace account to continue.</p>
      </div>
      {message && <p className="text-sm text-primary">{message}</p>}
      <SignupForm onSuccess={handleSuccess} />
    </section>
  );
}
