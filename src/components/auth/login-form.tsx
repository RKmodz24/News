'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/firebase';
import { 
  signInWithEmailAndPassword,
  setPersistence,
  browserLocalPersistence
} from 'firebase/auth';
import { firebaseConfig } from '@/firebase/config';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, LogIn } from 'lucide-react';

function LoginButton({ pending }: { pending: boolean }) {
  return (
    <Button type="submit" className="w-full" aria-disabled={pending}>
      <LogIn className="mr-2 h-4 w-4" />
      {pending ? 'Logging in...' : 'Log In'}
    </Button>
  );
}

export default function LoginForm() {
  const auth = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (firebaseConfig.apiKey.startsWith("REPLACE_WITH_")) {
        setErrorMessage("Firebase is not configured. Please add your Firebase project configuration to src/firebase/config.ts");
        return;
    }

    if (!auth) {
      setErrorMessage("Authentication service is not available.");
      return;
    }
    setIsSubmitting(true);
    setErrorMessage(undefined);

    try {
      await setPersistence(auth, browserLocalPersistence);
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/admin/dashboard');
    } catch (error: any) {
      console.error("Login Error Object:", error);
      let message = 'An unexpected error occurred. Please try again.';
      if (error && typeof error.code === 'string') {
          switch (error.code) {
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
              message = 'Invalid email or password.';
              break;
            case 'auth/invalid-email':
              message = 'Please enter a valid email address.';
              break;
            case 'auth/api-key-not-valid':
                message = 'Firebase API Key is invalid. Please check the configuration in src/firebase/config.ts.';
                break;
            default:
              // Use the error message from Firebase if available
              message = error.message || message;
              break;
          }
      }
      setErrorMessage(message);
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="your@email.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input 
          id="password" 
          name="password" 
          type="password" 
          required 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div>
        <LoginButton pending={isSubmitting} />
      </div>
      {errorMessage && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Login Failed</AlertTitle>
          <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
      )}
    </form>
  );
}
