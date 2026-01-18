'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { signIn, signOut } from '@/lib/auth';
import { 
  createPost as dbCreatePost,
  updatePost as dbUpdatePost,
  deletePost as dbDeletePost,
  createCategory as dbCreateCategory,
  updateCategory as dbUpdateCategory,
  deleteCategory as dbDeleteCategory
} from '@/lib/data';

// Authentication Actions
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function authenticate(prevState: string | undefined, formData: FormData) {
  try {
    const { email, password } = loginSchema.parse(Object.fromEntries(formData));
    await signIn({ email, password });
  } catch (error) {
    if (error instanceof Error && error.message.includes('Invalid credentials')) {
      return 'Invalid credentials.';
    }
    return 'Something went wrong.';
  }
  redirect('/admin/dashboard');
}

export async function handleSignOut() {
  await signOut();
}

// Contact Form Action
const contactSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email(),
  message: z.string().min(10, 'Message is too short'),
});

export async function submitContactForm(formData: FormData) {
  try {
    const parsedData = contactSchema.parse(Object.fromEntries(formData));
    // In a real app, you would send an email or save to a database here.
    console.log('Contact form submitted:', parsedData);
  } catch (error) {
    console.error('Contact form submission error:', error);
    // Handle validation errors if needed, though client-side validation should catch this.
    return;
  }
  redirect('/contact?success=true'); // Or show a success message
}

// Post Actions
const postSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  content: z.string().min(1, "Content is required"),
  categoryId: z.string().min(1, "Category is required"),
  status: z.enum(['draft', 'published']),
  seoTitle: z.string().min(1, "SEO Title is required"),
  metaDescription: z.string().min(1, "Meta Description is required"),
  featuredImageUrl: z.string().url("Must be a valid URL"),
  imageHint: z.string().optional(),
});

export async function savePost(formData: FormData) {
  const data = Object.fromEntries(formData);
  const validatedFields = postSchema.safeParse(data);

  if (!validatedFields.success) {
    console.error(validatedFields.error);
    // In a real app, you'd return these errors to the form.
    throw new Error('Validation failed.');
  }

  const { id, ...postData } = validatedFields.data;

  try {
    if (id) {
      await dbUpdatePost(id, postData);
    } else {
      await dbCreatePost(postData);
    }
  } catch(error) {
    console.error(error);
    throw new Error('Failed to save post.');
  }

  revalidatePath('/admin/dashboard/posts');
  revalidatePath('/blog');
  revalidatePath('/');
  redirect('/admin/dashboard/posts');
}

export async function removePost(id: string) {
  try {
    await dbDeletePost(id);
    revalidatePath('/admin/dashboard/posts');
    revalidatePath('/blog');
    revalidatePath('/');
  } catch (error) {
    console.error(error);
    throw new Error('Failed to delete post.');
  }
}

// Category Actions
const categorySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Name is required"),
  slug: z.string().min(1, "Slug is required"),
});

export async function saveCategory(formData: FormData) {
  const data = Object.fromEntries(formData);
  const validatedFields = categorySchema.safeParse(data);
  
  if (!validatedFields.success) {
    console.error(validatedFields.error);
    throw new Error('Validation failed.');
  }
  
  const { id, ...catData } = validatedFields.data;

  try {
    if (id) {
      await dbUpdateCategory(id, catData);
    } else {
      await dbCreateCategory(catData);
    }
  } catch (error) {
    console.error(error);
    throw new Error('Failed to save category.');
  }

  revalidatePath('/admin/dashboard/categories');
  revalidatePath('/');
}

export async function removeCategory(id: string) {
  try {
    await dbDeleteCategory(id);
    revalidatePath('/admin/dashboard/categories');
    revalidatePath('/');
  } catch (error) {
    console.error(error);
    if (error instanceof Error) {
       return { error: error.message };
    }
    return { error: 'Failed to delete category.' };
  }
}
