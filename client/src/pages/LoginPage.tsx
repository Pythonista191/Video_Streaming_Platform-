import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { useAuth } from '@/context/AuthContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { setAuthenticated, setToken } = useAuth();
  const [message, setMessage] = useState<string | null>(null);

  const handleSuccess = (token?: string) => {
    setAuthenticated(true);
    setToken(token ?? null);
    setMessage('Signed in successfully.');
    navigate('/');
  };

  return (
    <section className="space-y-4">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Login</h1>
        <p className="text-sm text-muted-foreground">Use your email and password to continue.</p>
      </div>
      {message && <p className="text-sm text-primary">{message}</p>}
      <LoginForm onSuccess={handleSuccess} />
    </section>
  );
}
