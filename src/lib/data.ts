import 'server-only';
import type { Post, Category } from './definitions';

// This is a mock database. In a real application, you would use a database.
let posts: Post[] = [
  {
    id: '1',
    title: 'प्रधानमंत्री किसान सम्मान निधि योजना: पूरी जानकारी',
    slug: 'pm-kisan-samman-nidhi-yojana',
    content: '<h1>प्रधानमंत्री किसान सम्मान निधि योजना</h1><p>यह योजना भारत सरकार द्वारा किसानों को आर्थिक सहायता प्रदान करने के लिए शुरू की गई है। इस योजना के तहत, पात्र किसानों को प्रति वर्ष ₹6,000 की राशि तीन समान किस्तों में प्रदान की जाती है।</p><h2>पात्रता</h2><ul><li>किसान के पास 2 हेक्टेयर से कम कृषि योग्य भूमि होनी चाहिए।</li><li>किसान किसी भी सरकारी पद पर नहीं होना चाहिए।</li></ul><br/><br/><h2>आवेदन कैसे करें</h2><p>आप आधिकारिक पीएम-किसान पोर्टल पर जाकर ऑनलाइन आवेदन कर सकते हैं।</p>',
    featuredImageUrl: 'https://picsum.photos/seed/101/800/600',
    imageHint: 'government document',
    categoryId: '1',
    status: 'published',
    seoTitle: 'PM Kisan Samman Nidhi Yojana 2024: Full Details',
    metaDescription: 'Learn everything about the PM Kisan Samman Nidhi Yojana, including eligibility, application process, and benefits for Indian farmers.',
    createdAt: new Date('2023-10-01T10:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-01T10:00:00Z').toISOString(),
  },
  {
    id: '2',
    title: 'ऑनलाइन पैन कार्ड के लिए आवेदन कैसे करें - स्टेप बाय स्टेप गाइड',
    slug: 'how-to-apply-for-pan-card-online',
    content: '<h1>ऑनलाइन पैन कार्ड आवेदन</h1><p>इस गाइड में, हम आपको बताएंगे कि आप घर बैठे ऑनलाइन पैन कार्ड के लिए कैसे आवेदन कर सकते हैं।</p>',
    featuredImageUrl: 'https://picsum.photos/seed/102/800/600',
    imageHint: 'laptop form',
    categoryId: '2',
    status: 'published',
    seoTitle: 'How to Apply for PAN Card Online - Step by Step Guide',
    metaDescription: 'A complete step-by-step guide on how to apply for a new PAN card online through the official government portal.',
    createdAt: new Date('2023-10-02T11:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-02T11:00:00Z').toISOString(),
  },
  {
    id: '3',
    title: '10वीं बोर्ड का रिजल्ट कैसे चेक करें',
    slug: 'how-to-check-10th-board-result',
    content: '<h1>10वीं बोर्ड रिजल्ट</h1><p>अपने 10वीं बोर्ड परीक्षा के परिणाम ऑनलाइन जांचने के लिए इन सरल चरणों का पालन करें।</p>',
    featuredImageUrl: 'https://picsum.photos/seed/103/800/600',
    imageHint: 'exam result',
    categoryId: '3',
    status: 'published',
    seoTitle: 'How to Check 10th Board Exam Result Online',
    metaDescription: 'Find out how to check your 10th board exam results online using your roll number and other details. Quick and easy steps.',
    createdAt: new Date('2023-10-03T12:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-03T12:00:00Z').toISOString(),
  },
  {
    id: '4',
    title: 'अपने मोबाइल की स्पीड कैसे बढ़ाएं: 5 आसान टिप्स',
    slug: 'how-to-increase-mobile-speed',
    content: '<h1>मोबाइल स्पीड बढ़ाएं</h1><p>अगर आपका फोन धीमा चल रहा है, तो ये 5 टिप्स आपके काम आ सकती हैं।</p>',
    featuredImageUrl: 'https://picsum.photos/seed/104/800/600',
    imageHint: 'smartphone settings',
    categoryId: '4',
    status: 'published',
    seoTitle: '5 Easy Tips to Increase Your Mobile Phone Speed',
    metaDescription: 'Is your phone running slow? Follow these 5 simple and effective tech tips to boost your smartphone\'s performance and speed.',
    createdAt: new Date('2023-10-04T13:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-04T13:00:00Z').toISOString(),
  },
  {
    id: '5',
    title: 'UPI क्या है और यह कैसे काम करता है?',
    slug: 'what-is-upi-and-how-it-works',
    content: '<h1>UPI की जानकारी</h1><p>यूनिफाइड पेमेंट्स इंटरफेस (UPI) भारत में एक तुरंत रियल-टाइम पेमेंट सिस्टम है।</p>',
    featuredImageUrl: 'https://picsum.photos/seed/105/800/600',
    imageHint: 'smartphone wifi',
    categoryId: '5',
    status: 'published',
    seoTitle: 'What is UPI and How Does It Work? A Beginner\'s Guide',
    metaDescription: 'Understand the basics of UPI (Unified Payments Interface), how it works, and why it has become the most popular payment method in India.',
    createdAt: new Date('2023-10-05T14:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-05T14:00:00Z').toISOString(),
  },
  {
    id: '6',
    title: 'ब्लॉगिंग से पैसे कैसे कमाएं (केवल शैक्षिक उद्देश्य)',
    slug: 'how-to-earn-money-from-blogging',
    content: '<h1>ब्लॉगिंग से कमाई</h1><p>यह पोस्ट केवल शैक्षिक उद्देश्यों के लिए है और आपको ब्लॉगिंग के माध्यम से कमाई की क्षमता के बारे में शिक्षित करती है।</p>',
    featuredImageUrl: 'https://picsum.photos/seed/106/800/600',
    imageHint: 'laptop graphs',
    categoryId: '6',
    status: 'draft',
    seoTitle: 'How to Earn Money From Blogging (Educational Purpose Only)',
    metaDescription: 'An educational guide on the various methods and strategies involved in monetizing a blog, such as advertising, affiliate marketing, and more.',
    createdAt: new Date('2023-10-06T15:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-06T15:00:00Z').toISOString(),
  },
  // Add more posts to have at least 12
  {
    id: '7',
    title: 'सुकन्या समृद्धि योजना - बेटियों के भविष्य के लिए एक बेहतरीन स्कीम',
    slug: 'sukanya-samriddhi-yojana',
    content: '<h1>सुकन्या समृद्धि योजना</h1><p>जानें सुकन्या समृद्धि योजना के बारे में, जो आपकी बेटी के भविष्य को सुरक्षित करने में मदद कर सकती है।</p>',
    featuredImageUrl: 'https://picsum.photos/seed/107/800/600',
    imageHint: 'girl smiling',
    categoryId: '1',
    status: 'published',
    seoTitle: 'Sukanya Samriddhi Yojana - A Great Scheme for Your Daughter\'s Future',
    metaDescription: 'Detailed information about Sukanya Samriddhi Yojana, including interest rates, eligibility, and how to open an account.',
    createdAt: new Date('2023-10-07T10:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-07T10:00:00Z').toISOString(),
  },
  {
    id: '8',
    title: 'ड्राइविंग लाइसेंस के लिए ऑनलाइन आवेदन करें',
    slug: 'apply-for-driving-license-online',
    content: '<h1>ड्राइविंग लाइसेंस आवेदन</h1><p>अब आप अपने ड्राइविंग लाइसेंस के लिए आसानी से ऑनलाइन आवेदन कर सकते हैं। पूरी प्रक्रिया यहाँ जानें।</p>',
    featuredImageUrl: 'https://picsum.photos/seed/108/800/600',
    imageHint: 'car road',
    categoryId: '2',
    status: 'published',
    seoTitle: 'Apply for Driving License Online in India',
    metaDescription: 'A step-by-step guide on the online application process for a new driving license in India through the Parivahan portal.',
    createdAt: new Date('2023-10-08T11:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-08T11:00:00Z').toISOString(),
  },
   {
    id: '9',
    title: 'SSC CGL एडमिट कार्ड 2024 डाउनलोड करें',
    slug: 'download-ssc-cgl-admit-card-2024',
    content: '<h1>SSC CGL एडमिट कार्ड</h1><p>SSC CGL 2024 परीक्षा के लिए अपना एडमिट कार्ड कैसे डाउनलोड करें, इसकी पूरी जानकारी यहाँ है।</p>',
    featuredImageUrl: 'https://picsum.photos/seed/109/800/600',
    imageHint: 'exam paper',
    categoryId: '3',
    status: 'published',
    seoTitle: 'Download SSC CGL Admit Card 2024',
    metaDescription: 'Direct links and instructions to download the SSC CGL 2024 admit card for all regions. Don\'t miss your exam!',
    createdAt: new Date('2023-10-09T12:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-09T12:00:00Z').toISOString(),
  },
  {
    id: '10',
    title: 'व्हाट्सएप के नए फीचर्स जो आपको जानने चाहिए',
    slug: 'new-whatsapp-features-you-should-know',
    content: '<h1>व्हाट्सएप के नए फीचर्स</h1><p>व्हाट्सएप ने हाल ही में कुछ कमाल के फीचर्स लॉन्च किए हैं। इनके बारे में यहाँ पढ़ें।</p>',
    featuredImageUrl: 'https://picsum.photos/seed/110/800/600',
    imageHint: 'mobile chat',
    categoryId: '4',
    status: 'published',
    seoTitle: 'New WhatsApp Features You Should Know About',
    metaDescription: 'Discover the latest features introduced by WhatsApp, including message editing, screen sharing, and more.',
    createdAt: new Date('2023-10-10T13:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-10T13:00:00Z').toISOString(),
  },
  {
    id: '11',
    title: 'भारत में 5G: स्पीड, प्लान्स और उपलब्धता',
    slug: '5g-in-india-speed-plans-availability',
    content: '<h1>भारत में 5G</h1><p>भारत में 5G टेक्नोलॉजी के बारे में सब कुछ जानें - स्पीड, प्रमुख कंपनियों के प्लान्स और आपके शहर में उपलब्धता।</p>',
    featuredImageUrl: 'https://picsum.photos/seed/111/800/600',
    imageHint: 'network tower',
    categoryId: '5',
    status: 'published',
    seoTitle: '5G in India: Speed, Plans, and Availability',
    metaDescription: 'A complete overview of 5G network in India. Learn about the speed, plans from Jio and Airtel, and availability in your city.',
    createdAt: new Date('2023-10-11T14:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-11T14:00:00Z').toISOString(),
  },
  {
    id: '12',
    title: 'फ्रीलांसिंग क्या है और कैसे शुरू करें?',
    slug: 'what-is-freelancing-and-how-to-start',
    content: '<h1>फ्रीलांसिंग की शुरुआत</h1><p>इस पोस्ट में फ्रीलांसिंग की दुनिया का परिचय दिया गया है और बताया गया है कि आप अपनी यात्रा कैसे शुरू कर सकते हैं।</p>',
    featuredImageUrl: 'https://picsum.photos/seed/112/800/600',
    imageHint: 'home office',
    categoryId: '6',
    status: 'published',
    seoTitle: 'What is Freelancing and How to Start? (Educational Guide)',
    metaDescription: 'An educational guide explaining what freelancing is, the pros and cons, and how you can start your journey as a freelancer.',
    createdAt: new Date('2023-10-12T15:00:00Z').toISOString(),
    updatedAt: new Date('2023-10-12T15:00:00Z').toISOString(),
  }
];

let categories: Category[] = [
  { id: '1', name: 'Sarkari Yojana', slug: 'sarkari-yojana' },
  { id: '2', name: 'Online Form', slug: 'online-form' },
  { id: '3', name: 'Result & Admit Card', slug: 'result-admit-card' },
  { id: '4', name: 'Tech Tips', slug: 'tech-tips' },
  { id: '5', name: 'Mobile & Internet', slug: 'mobile-internet' },
  { id: '6', name: 'Online Earning', slug: 'online-earning' },
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// POSTS API
export async function getPosts(): Promise<Post[]> {
  await delay(100);
  return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getPublishedPosts(): Promise<Post[]> {
  await delay(100);
  return posts
    .filter(post => post.status === 'published')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getPostById(id: string): Promise<Post | undefined> {
  await delay(100);
  return posts.find(post => post.id === id);
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  await delay(100);
  return posts.find(post => post.slug === slug);
}

export async function getPostsByCategoryId(categoryId: string): Promise<Post[]> {
  await delay(100);
  return posts
    .filter(post => post.categoryId === categoryId && post.status === 'published')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function createPost(data: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>): Promise<Post> {
  await delay(500);
  const newPost: Post = {
    ...data,
    id: (posts.length + 1).toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  posts.unshift(newPost);
  return newPost;
}

export async function updatePost(id: string, data: Partial<Omit<Post, 'id'>>): Promise<Post | undefined> {
  await delay(500);
  const postIndex = posts.findIndex(p => p.id === id);
  if (postIndex === -1) return undefined;
  
  posts[postIndex] = { ...posts[postIndex], ...data, updatedAt: new Date().toISOString() };
  return posts[postIndex];
}

export async function deletePost(id: string): Promise<boolean> {
  await delay(500);
  const initialLength = posts.length;
  posts = posts.filter(p => p.id !== id);
  return posts.length < initialLength;
}


// CATEGORIES API
export async function getCategories(): Promise<Category[]> {
  await delay(100);
  return categories;
}

export async function getCategoryById(id: string): Promise<Category | undefined> {
  await delay(50);
  return categories.find(cat => cat.id === id);
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  await delay(50);
  return categories.find(cat => cat.slug === slug);
}

export async function createCategory(data: Omit<Category, 'id'>): Promise<Category> {
  await delay(500);
  const newCategory: Category = {
    ...data,
    id: (categories.length + 1).toString(),
  };
  categories.push(newCategory);
  return newCategory;
}

export async function updateCategory(id: string, data: Partial<Omit<Category, 'id'>>): Promise<Category | undefined> {
  await delay(500);
  const catIndex = categories.findIndex(c => c.id === id);
  if (catIndex === -1) return undefined;

  categories[catIndex] = { ...categories[catIndex], ...data };
  return categories[catIndex];
}

export async function deleteCategory(id: string): Promise<boolean> {
  await delay(500);
  const initialLength = categories.length;
  // Check if any post is using this category
  const isUsed = posts.some(p => p.categoryId === id);
  if (isUsed) {
    throw new Error('Category is in use and cannot be deleted.');
  }
  categories = categories.filter(c => c.id !== id);
  return categories.length < initialLength;
}
