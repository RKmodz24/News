import PublicLayout from '@/components/layout/public-layout';
import PostCard from '@/components/blog/post-card';
import { getPublishedPosts } from '@/lib/data';

export const metadata = {
  title: 'ब्लॉग',
  description: 'हमारे सभी लेख पढ़ें - सरकारी योजना, ऑनलाइन फॉर्म, टेक टिप्स, और बहुत कुछ।',
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <PublicLayout>
      <h1 className="text-4xl font-bold mb-8 border-b-4 border-primary pb-2">
        सभी पोस्ट (All Posts)
      </h1>
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p>अभी कोई पोस्ट नहीं है।</p>
      )}
    </PublicLayout>
  );
}
