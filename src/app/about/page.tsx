import PublicLayout from '@/components/layout/public-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Newspaper, Target, Eye } from 'lucide-react';

export const metadata = {
  title: 'हमारे बारे में',
  description: 'Sarkari Suvidha के मिशन, विजन और हमारे लक्ष्यों के बारे में जानें।',
};

export default function AboutPage() {
  return (
    <PublicLayout>
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-center">हमारे बारे में (About Us)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8 text-lg leading-relaxed">
          <p className="text-center text-muted-foreground">
            Sarkari Suvidha में आपका स्वागत है। हम भारत के नागरिकों को सरकारी योजनाओं, ऑनलाइन फॉर्म्स, परीक्षा परिणामों और नवीनतम तकनीकी जानकारी से अवगत कराने के लिए समर्पित हैं।
          </p>

          <div className="grid md:grid-cols-2 gap-8 pt-8">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                  <Target className="h-8 w-8" />
                </div>
                <h2 className="text-2xl font-semibold">हमारा मिशन</h2>
              </div>
              <p className="text-muted-foreground">
                हमारा मिशन प्रत्येक भारतीय नागरिक तक सटीक, विश्वसनीय और समय पर जानकारी पहुंचाना है। हम जटिल सरकारी प्रक्रियाओं को सरल बनाना चाहते हैं ताकि हर कोई आसानी से सरकारी योजनाओं का लाभ उठा सके और डिजिटल दुनिया में आगे बढ़ सके।
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-accent/20 text-green-700 p-3 rounded-full">
                  <Eye className="h-8 w-8" />
                </div>
                <h2 className="text-2xl font-semibold">हमारा विजन</h2>
              </div>
              <p className="text-muted-foreground">
                हम एक ऐसे डिजिटल भारत की कल्पना करते हैं जहां सूचना तक पहुंच किसी के लिए बाधा न हो। Sarkari Suvidha को हम सूचना का एक ऐसा विश्वसनीय स्रोत बनाना चाहते हैं जिस पर करोड़ों भारतीय भरोसा करें।
              </p>
            </div>
          </div>

          <div className="text-center pt-8">
            <h3 className="text-2xl font-semibold mb-4">हम क्या करते हैं?</h3>
            <p className="max-w-3xl mx-auto text-muted-foreground">
              हम विभिन्न विषयों पर गहन शोध करते हैं और उन्हें सरल, समझने योग्य हिंदी भाषा में प्रस्तुत करते हैं। हमारी श्रेणियां, जैसे कि सरकारी योजना, ऑनलाइन फॉर्म, रिजल्ट और एडमिट कार्ड, और टेक टिप्स, विशेष रूप से आपकी जरूरतों को ध्यान में रखकर बनाई गई हैं।
            </p>
          </div>
        </CardContent>
      </Card>
    </PublicLayout>
  );
}
