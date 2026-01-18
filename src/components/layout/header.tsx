import Link from 'next/link';
import { Menu, Search, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { getCategories } from '@/lib/data';
import type { Category } from '@/lib/definitions';

async function MainNav() {
  const categories = await getCategories();

  const navLinks = [
    { href: '/', label: 'होम' },
    { href: '/blog', label: 'ब्लॉग' },
    ...categories.map(cat => ({ href: `/category/${cat.slug}`, label: cat.name })),
    { href: '/about', label: 'हमारे बारे में' },
    { href: '/contact', label: 'संपर्क करें' },
  ];

  return (
    <>
      <nav className="hidden md:flex md:items-center md:gap-4 lg:gap-6 text-sm font-medium">
        {navLinks.slice(0, 7).map(link => (
          <Link key={link.href} href={link.href} className="transition-colors hover:text-primary">
            {link.label}
          </Link>
        ))}
      </nav>

      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="shrink-0 md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation Menu</SheetTitle>
          </SheetHeader>
          <nav className="grid gap-6 text-lg font-medium">
            <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
              <Newspaper className="h-6 w-6" />
              <span>Sarkari Suvidha</span>
            </Link>
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className="hover:text-primary">
                {link.label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <MainNav />
        </div>
        <Link href="/" className="hidden md:flex items-center gap-2 text-xl font-bold">
          <Newspaper className="h-6 w-6 text-primary" />
          <span className="font-headline">Sarkari Suvidha</span>
        </Link>
        <div className="flex items-center gap-2">
          <form className="relative hidden lg:block">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="खोजें..."
              className="pl-8 w-40"
            />
          </form>
          <Button variant="secondary" size="sm" asChild>
            <Link href="/admin">एडमिन लॉगिन</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
