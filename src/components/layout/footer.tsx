import Link from 'next/link';
import { Newspaper } from 'lucide-react';
import AdPlaceholder from '@/components/ad-placeholder';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { href: '/about', label: 'हमारे बारे में' },
    { href: '/contact', label: 'संपर्क करें' },
    { href: '/privacy-policy', label: 'प्राइवेसी पॉलिसी' },
    { href: '/terms-and-conditions', label: 'नियम और शर्तें' },
    { href: '/disclaimer', label: 'अस्वीकरण' },
  ];

  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container py-8">
        <div className="mb-8">
          <AdPlaceholder height="100px" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold">
              <Newspaper className="h-6 w-6 text-primary" />
              <span className="font-headline">Sarkari Suvidha</span>
            </Link>
            <p className="text-muted-foreground">
              सरकारी योजनाओं, ऑनलाइन फॉर्म, और तकनीक से जुड़ी नवीनतम जानकारी पाएं।
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  {footerLinks.slice(0, 3).map(link => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Legal</h3>
                <ul className="space-y-2">
                  {footerLinks.slice(3).map(link => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-muted-foreground">
          <p>&copy; {currentYear} Sarkari Suvidha. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
