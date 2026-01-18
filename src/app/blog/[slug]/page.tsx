import { getPostBySlug, getCategoryById, getPublishedPosts } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import PublicLayout from '@/components/layout/public-layout';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { CalendarDays, UserCircle } from 'lucide-react';
import type { Metadata } from 'next';
import AdPlaceholder from '@/components/ad-placeholder';
import PostContent from '@/components/blog/post-content';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: post.seoTitle,
    description: post.metaDescription,
  };
}

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({ params }: Props) {
  const post = await getPostBySlug(params.slug);

  if (!post || post.status !== 'published') {
    notFound();
  }

  const category = await getCategoryById(post.categoryId);
  const formattedDate = new Date(post.createdAt).toLocaleDateString('hi-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <PublicLayout>
      <article className="bg-card p-4 sm:p-6 md:p-8 rounded-lg shadow-sm">
        <header className="mb-6">
          {category && (
            <Badge variant="default" className="mb-4">
              <Link href={`/category/${category.slug}`}>{category.name}</Link>
            </Badge>
          )}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <UserCircle className="h-4 w-4" />
              <span>एडमिन</span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              <time dateTime={post.createdAt}>{formattedDate}</time>
            </div>
          </div>
        </header>

        <div className="my-6">
          <Image
            src={post.featuredImageUrl}
            alt={post.title}
            width={1200}
            height={675}
            className="w-full h-auto rounded-lg object-cover"
            priority
            data-ai-hint={post.imageHint}
          />
        </div>
        
        <div className="my-8">
            <AdPlaceholder height="90px" />
        </div>

        <PostContent content={post.content} />

        <div className="my-8">
            <AdPlaceholder height="250px" />
        </div>

      </article>
    </PublicLayout>
  );
}
