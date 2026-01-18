export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  content: string; // HTML content
  featuredImageUrl: string;
  imageHint: string;
  categoryId: string;
  status: 'draft' | 'published';
  seoTitle: string;
  metaDescription: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
};

export type ContactFormData = {
  name: string;
  email: string;
  message: string;
};
