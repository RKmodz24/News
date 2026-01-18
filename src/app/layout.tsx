import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Sarkari Suvidha - Sarkari Yojana, Online Forms, and More',
    template: '%s | Sarkari Suvidha',
  },
  description: 'Your one-stop destination for information on government schemes, online forms, results, admit cards, and tech tips in Hindi.',
  keywords: ['Sarkari Yojana', 'Online Form', 'Sarkari Result', 'Admit Card', 'Tech Tips Hindi'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
