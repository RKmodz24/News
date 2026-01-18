import PublicLayout from '@/components/layout/public-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, MessageSquare, User } from 'lucide-react';
import { submitContactForm } from '@/lib/actions';

export const metadata = {
  title: 'संपर्क करें',
  description: 'Sarkari Suvidha से संपर्क करें। अपने प्रश्न, सुझाव या प्रतिक्रिया हमें भेजें।',
};

export default function ContactPage() {
  return (
    <PublicLayout>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">संपर्क करें (Contact Us)</CardTitle>
          <CardDescription>
            आपके कोई प्रश्न या सुझाव हैं? नीचे दिए गए फॉर्म को भरें।
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={submitContactForm} className="max-w-xl mx-auto space-y-6">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input type="text" name="name" placeholder="आपका नाम" required className="pl-10" />
            </div>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input type="email" name="email" placeholder="आपका ईमेल" required className="pl-10" />
            </div>
            <div className="relative">
               <MessageSquare className="absolute left-3 top-4 h-5 w-5 text-muted-foreground" />
              <Textarea name="message" placeholder="आपका संदेश" required className="pl-10 min-h-[150px]" />
            </div>
            <Button type="submit" className="w-full">
              संदेश भेजें
            </Button>
          </form>
        </CardContent>
      </Card>
    </PublicLayout>
  );
}
