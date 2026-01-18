import { getCategoryBySlug, getPostsByCategoryId, getCategories } from '@/lib/data';
import { notFound } from 'next/navigation';
import PublicLayout from '@/components/layout/public-layout';
import PostCard from '@/components/blog/post-card';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await getCategoryBySlug(params.slug);

  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: category.name,
    description: `Browse all articles in the ${category.name} category.`,
  };
}

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export default async function CategoryPage({ params }: Props) {
  const category = await getCategoryBySlug(params.slug);

  if (!category) {
    notFound();
  }

  const posts = await getPostsByCategoryId(category.id);

  return (
    <PublicLayout>
      <h1 className="text-4xl font-bold mb-8 border-b-4 border-primary pb-2">
        श्रेणी: {category.name}
      </h1>
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p>इस श्रेणी में अभी कोई पोस्ट नहीं है।</p>
      )}
    </PublicLayout>
  );
}
