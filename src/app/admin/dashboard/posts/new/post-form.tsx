'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { savePost } from '@/lib/actions';
import type { Category, Post } from '@/lib/definitions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const postSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  content: z.string().min(1, "Content is required"),
  categoryId: z.string().min(1, "Category is required"),
  status: z.enum(['draft', 'published']),
  seoTitle: z.string().min(1, "SEO Title is required"),
  metaDescription: z.string().min(1, "Meta Description is required"),
  featuredImageUrl: z.string().url("Must be a valid URL from picsum.photos"),
  imageHint: z.string().optional().default(''),
});

type PostFormData = z.infer<typeof postSchema>;

interface PostFormProps {
  categories: Category[];
  post?: Post;
}

export default function PostForm({ categories, post }: PostFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting }, control, setValue } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: post?.title || '',
      slug: post?.slug || '',
      content: post?.content || '',
      categoryId: post?.categoryId || '',
      status: post?.status || 'draft',
      seoTitle: post?.seoTitle || '',
      metaDescription: post?.metaDescription || '',
      featuredImageUrl: post?.featuredImageUrl || 'https://picsum.photos/seed/113/800/600',
      imageHint: post?.imageHint || 'generic abstract',
    },
  });

  const onSubmit = async (data: PostFormData) => {
    const formData = new FormData();
    if (post?.id) {
        formData.append('id', post.id);
    }
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });

    try {
      await savePost(formData);
      toast({
        title: "Success!",
        description: `Post has been ${post?.id ? 'updated' : 'created'}.`,
      });
      router.push('/admin/dashboard/posts');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save the post. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div>
          <Label htmlFor="title">Post Title</Label>
          <Input id="title" {...register('title')} />
          {errors.title && <p className="text-destructive text-sm mt-1">{errors.title.message}</p>}
        </div>
        <div>
          <Label htmlFor="slug">URL Slug</Label>
          <Input id="slug" {...register('slug')} />
          {errors.slug && <p className="text-destructive text-sm mt-1">{errors.slug.message}</p>}
        </div>
        <div>
          <Label htmlFor="content">Content (Rich Text Editor)</Label>
          <Textarea id="content" {...register('content')} rows={25} placeholder="Use HTML for formatting." />
          <p className="text-sm text-muted-foreground mt-1">A proper rich text editor (e.g., TipTap) can be integrated here.</p>
          {errors.content && <p className="text-destructive text-sm mt-1">{errors.content.message}</p>}
        </div>
      </div>
      <div className="lg:col-span-1 space-y-6">
        <div>
          <Label>Status</Label>
          <RadioGroup
            defaultValue={post?.status || 'draft'}
            onValueChange={(value: 'draft' | 'published') => setValue('status', value)}
            className="flex gap-4 mt-2"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="draft" id="draft" />
              <Label htmlFor="draft">Draft</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="published" id="published" />
              <Label htmlFor="published">Published</Label>
            </div>
          </RadioGroup>
        </div>
        <div>
          <Label htmlFor="categoryId">Category</Label>
          <Select
            onValueChange={(value) => setValue('categoryId', value)}
            defaultValue={post?.categoryId}
          >
            <SelectTrigger id="categoryId">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.categoryId && <p className="text-destructive text-sm mt-1">{errors.categoryId.message}</p>}
        </div>
        <div>
            <Label htmlFor="featuredImageUrl">Featured Image URL</Label>
            <Input id="featuredImageUrl" {...register('featuredImageUrl')} />
             <p className="text-sm text-muted-foreground mt-1">Use a URL from picsum.photos. A media library can be built here.</p>
            {errors.featuredImageUrl && <p className="text-destructive text-sm mt-1">{errors.featuredImageUrl.message}</p>}
        </div>
         <div>
            <Label htmlFor="imageHint">Image AI Hint</Label>
            <Input id="imageHint" {...register('imageHint')} placeholder="e.g., 'government document'" />
             <p className="text-sm text-muted-foreground mt-1">One or two keywords for AI image search.</p>
            {errors.imageHint && <p className="text-destructive text-sm mt-1">{errors.imageHint.message}</p>}
        </div>
        <div className="space-y-4 p-4 border rounded-lg bg-secondary/50">
            <h3 className="font-semibold">SEO Settings</h3>
            <div>
              <Label htmlFor="seoTitle">SEO Title</Label>
              <Input id="seoTitle" {...register('seoTitle')} />
              {errors.seoTitle && <p className="text-destructive text-sm mt-1">{errors.seoTitle.message}</p>}
            </div>
            <div>
              <Label htmlFor="metaDescription">Meta Description</Label>
              <Textarea id="metaDescription" {...register('metaDescription')} rows={3} />
              {errors.metaDescription && <p className="text-destructive text-sm mt-1">{errors.metaDescription.message}</p>}
            </div>
        </div>
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? 'Saving...' : (post?.id ? 'Update Post' : 'Create Post')}
        </Button>
      </div>
    </form>
  );
}
