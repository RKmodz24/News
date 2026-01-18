import { getCategories } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import PostForm from './post-form';

export const metadata = {
    title: 'Add New Post'
}

export default async function NewPostPage() {
  const categories = await getCategories();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Post</CardTitle>
        <CardDescription>Fill out the form below to create a new blog post.</CardDescription>
      </CardHeader>
      <CardContent>
        <PostForm categories={categories} />
      </CardContent>
    </Card>
  );
}
