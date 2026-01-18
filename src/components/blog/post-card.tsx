import Link from 'next/link';
import Image from 'next/image';
import type { Post } from '@/lib/definitions';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getCategoryById } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

export default async function PostCard({ post }: { post: Post }) {
  const category = await getCategoryById(post.categoryId);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/blog/${post.slug}`} className="block">
          <Image
            src={post.featuredImageUrl}
            alt={post.title}
            width={800}
            height={450}
            className="w-full h-48 object-cover"
            data-ai-hint={post.imageHint}
          />
        </Link>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        {category && (
          <Badge variant="outline" className="mb-2">
            <Link href={`/category/${category.slug}`}>{category.name}</Link>
          </Badge>
        )}
        <CardTitle className="text-lg leading-snug">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
            {post.title}
          </Link>
        </CardTitle>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Link href={`/blog/${post.slug}`} className="flex items-center gap-2 text-sm font-semibold text-primary">
          पूरा पढ़ें <ArrowRight className="h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  );
}
