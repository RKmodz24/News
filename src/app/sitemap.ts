import { getPublishedPosts, getCategories } from '@/lib/data';
import type { MetadataRoute } from 'next';

const BASE_URL = 'https://your-domain.com'; // Replace with your actual domain

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const staticRoutes = [
    '',
    '/blog',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
    '/disclaimer',
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date().toISOString(),
  }));

  // Dynamic post pages
  const posts = await getPublishedPosts();
  const postRoutes = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.updatedAt,
  }));

  // Dynamic category pages
  const categories = await getCategories();
  const categoryRoutes = categories.map((category) => ({
    url: `${BASE_URL}/category/${category.slug}`,
    lastModified: new Date().toISOString(), // Categories don't have an updatedAt, use current date
  }));

  return [...staticRoutes, ...postRoutes, ...categoryRoutes];
}
