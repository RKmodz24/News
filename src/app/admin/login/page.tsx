'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase/auth/use-user';
import LoginForm from '@/components/auth/login-form';
import { Newspaper } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminLoginPage() {
    const { user, isLoading } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && user) {
            router.push('/admin/dashboard');
        }
    }, [user, isLoading, router]);

    if (isLoading || user) {
        return (
             <main className="flex items-center justify-center min-h-screen bg-secondary">
                <div className="w-full max-w-md p-8 space-y-8">
                    <Skeleton className="h-10 w-48 mx-auto" />
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
            </main>
        )
    }
    
    return (
        <main className="flex items-center justify-center min-h-screen bg-secondary">
            <div className="w-full max-w-md p-8 space-y-8 bg-card rounded-lg shadow-lg">
                <div className="text-center">
                    <div className="flex justify-center mb-4">
                        <Newspaper className="w-12 h-12 text-primary" />
                    </div>
                    <h1 className="text-3xl font-bold">Admin Panel Login</h1>
                    <p className="text-muted-foreground">Welcome back to Sarkari Suvidha</p>
                </div>
                <LoginForm />
            </div>
        </main>
    )
}
