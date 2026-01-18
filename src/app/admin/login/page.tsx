import LoginForm from "@/components/auth/login-form";
import { Newspaper } from "lucide-react";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export const metadata = {
    title: 'Admin Login'
}

export default async function AdminLoginPage() {
    const session = await getSession();
    if (session) {
        redirect('/admin/dashboard');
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
