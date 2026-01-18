import PublicLayout from '@/components/layout/public-layout';
import PostCard from '@/components/blog/post-card';
import { getPublishedPosts } from '@/lib/data';
import type { Post } from '@/lib/definitions';

export default async function Home() {
  const allPosts: Post[] = await getPublishedPosts();
  
  // In a real app, "popular" would be based on analytics/views
  const latestPosts = allPosts.slice(0, 6);
  const popularPosts = allPosts.slice(6, 12);

  return (
    <PublicLayout>
      <div className="space-y-12">
        <section>
          <h2 className="text-3xl font-bold border-b-4 border-primary pb-2 mb-6">
            ताज़ा पोस्ट (Latest Posts)
          </h2>
          {latestPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p>अभी कोई नई पोस्ट नहीं है।</p>
          )}
        </section>

        {popularPosts.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold border-b-4 border-primary pb-2 mb-6">
              लोकप्रिय पोस्ट (Popular Posts)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {popularPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        )}
      </div>
    </PublicLayout>
  );
}
