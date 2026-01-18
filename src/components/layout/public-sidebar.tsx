import Link from 'next/link';
import { FolderKanban, Star } from 'lucide-react';
import AdPlaceholder from '@/components/ad-placeholder';
import { getCategories, getPublishedPosts } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default async function PublicSidebar() {
  const categories = await getCategories();
  const popularPosts = (await getPublishedPosts()).slice(0, 5); // Dummy popular posts

  return (
    <div className="sticky top-20 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <FolderKanban className="h-5 w-5 text-primary" />
            <span>श्रेणियाँ (Categories)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  href={`/category/${category.slug}`}
                  className="block p-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <div className="my-4">
        <AdPlaceholder height="250px" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Star className="h-5 w-5 text-primary" />
            <span>लोकप्रिय पोस्ट</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {popularPosts.map((post, index) => (
              <li key={post.id}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {post.title}
                </Link>
                {index < popularPosts.length - 1 && <Separator className="mt-4" />}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <div className="my-4">
        <AdPlaceholder height="250px" />
      </div>
    </div>
  );
}
