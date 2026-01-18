import { getPostById, getCategories } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import PostForm from '../new/post-form';

export const metadata = {
    title: 'Edit Post'
}

export default async function EditPostPage({ params }: { params: { id: string } }) {
  const [post, categories] = await Promise.all([
    getPostById(params.id),
    getCategories()
  ]);

  if (!post) {
    notFound();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Post</CardTitle>
        <CardDescription>Make changes to your existing post.</CardDescription>
      </CardHeader>
      <CardContent>
        <PostForm categories={categories} post={post} />
      </CardContent>
    </Card>
  );
}
