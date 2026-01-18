import PublicLayout from '@/components/layout/public-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata = {
  title: 'अस्वीकरण',
  description: 'Sarkari Suvidha के लिए अस्वीकरण पढ़ें।',
};

export default function DisclaimerPage() {
  return (
    <PublicLayout>
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold">अस्वीकरण (Disclaimer)</CardTitle>
        </CardHeader>
        <CardContent className="prose dark:prose-invert max-w-none">
          <p>Sarkari Suvidha (sarkarisuvidha.com) एक निजी ब्लॉग है जो सरकारी योजनाओं और अन्य संबंधित विषयों पर जानकारी प्रदान करता है। यह किसी भी तरह से किसी भी सरकारी निकाय, एजेंसी या संगठन से संबद्ध नहीं है।</p>
          
          <p>इस वेबसाइट पर प्रदान की गई सभी जानकारी केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है। हम विभिन्न ऑनलाइन और ऑफलाइन स्रोतों से जानकारी एकत्र करते हैं। यद्यपि हम सटीकता और समयबद्धता सुनिश्चित करने के लिए हर संभव प्रयास करते हैं, हम प्रदान की गई जानकारी की पूर्ण सटीकता, विश्वसनीयता या पूर्णता की गारंटी नहीं दे सकते।</p>

          <p>पाठकों को सलाह दी जाती है कि वे किसी भी योजना के लिए आवेदन करने या कोई भी निर्णय लेने से पहले संबंधित योजना की आधिकारिक वेबसाइट पर जाकर जानकारी को सत्यापित करें। इस वेबसाइट पर दी गई जानकारी के आधार पर पाठक द्वारा की गई किसी भी कार्रवाई के लिए Sarkari Suvidha जिम्मेदार नहीं होगा।</p>

          <p>हमारी वेबसाइट में तृतीय-पक्ष वेबसाइटों के लिंक हो सकते हैं। हम उन वेबसाइटों की सामग्री या गोपनीयता प्रथाओं के लिए जिम्मेदार नहीं हैं।</p>

          <p>इस वेबसाइट का उपयोग करके, आप इस अस्वीकरण की शर्तों से सहमत होते हैं।</p>
        </CardContent>
      </Card>
    </PublicLayout>
  );
}
