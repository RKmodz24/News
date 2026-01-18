'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase/auth/use-user';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (user) {
        router.replace('/admin/dashboard');
      } else {
        router.replace('/admin/login');
      }
    }
  }, [user, isLoading, router]);

  // Render a skeleton loader while checking auth state
  return (
     <main className="flex items-center justify-center min-h-screen bg-secondary">
        <div className="w-full max-w-md p-8 space-y-8">
            <Skeleton className="h-10 w-48 mx-auto" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-10 w-full" />
        </div>
    </main>
  );
}
