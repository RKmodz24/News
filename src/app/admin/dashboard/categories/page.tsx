'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { saveCategory, removeCategory } from '@/lib/actions';
import type { Category } from '@/lib/definitions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';
import { Trash, Edit } from 'lucide-react';
import { getCategories } from '@/lib/data';

const categorySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
  slug: z.string().min(1, 'Slug is required'),
});
type CategoryFormData = z.infer<typeof categorySchema>;

function CategoryForm({ category, onFinished }: { category?: Category; onFinished: () => void }) {
  const { toast } = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      id: category?.id,
      name: category?.name || '',
      slug: category?.slug || '',
    },
  });

  const onSubmit = async (data: CategoryFormData) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });

    try {
      await saveCategory(formData);
      toast({
        title: 'Success!',
        description: `Category has been ${category?.id ? 'updated' : 'created'}.`,
      });
      reset();
      onFinished();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save category.',
        variant: 'destructive',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="name">Category Name</Label>
        <Input id="name" {...register('name')} />
        {errors.name && <p className="text-destructive text-sm mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <Label htmlFor="slug">URL Slug</Label>
        <Input id="slug" {...register('slug')} />
        {errors.slug && <p className="text-destructive text-sm mt-1">{errors.slug.message}</p>}
      </div>
      <DialogFooter>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save Category'}
        </Button>
      </DialogFooter>
    </form>
  );
}

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | undefined>(undefined);
    const { toast } = useToast();
    
    const fetchCategories = async () => {
        setIsLoading(true);
        const cats = await getCategories();
        setCategories(cats);
        setIsLoading(false);
    }

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleFormFinished = () => {
        setIsDialogOpen(false);
        setEditingCategory(undefined);
        fetchCategories();
    }

    const handleDelete = async (id: string) => {
        const result = await removeCategory(id);
        if (result?.error) {
             toast({
                title: 'Error',
                description: result.error,
                variant: 'destructive',
            });
        } else {
            toast({
                title: 'Success!',
                description: 'Category has been deleted.',
            });
            fetchCategories();
        }
    };
    
    return (
        <div className="grid gap-6 md:grid-cols-5">
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Add New Category</CardTitle>
                        <CardDescription>Create a new category for your posts.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <CategoryForm onFinished={handleFormFinished} />
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-3">
                <Card>
                    <CardHeader>
                        <CardTitle>Existing Categories</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Slug</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {isLoading ? (
                                    <TableRow>
                                        <TableCell colSpan={3} className="text-center">Loading...</TableCell>
                                    </TableRow>
                                ) : (
                                    categories.map((cat) => (
                                        <TableRow key={cat.id}>
                                            <TableCell className="font-medium">{cat.name}</TableCell>
                                            <TableCell>{cat.slug}</TableCell>
                                            <TableCell className="text-right">
                                                <Dialog open={isDialogOpen && editingCategory?.id === cat.id} onOpenChange={(open) => { if (!open) setEditingCategory(undefined); setIsDialogOpen(open); }}>
                                                    <DialogTrigger asChild>
                                                        <Button variant="ghost" size="icon" onClick={() => setEditingCategory(cat)}>
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <DialogHeader>
                                                            <DialogTitle>Edit Category</DialogTitle>
                                                        </DialogHeader>
                                                        <CategoryForm category={editingCategory} onFinished={handleFormFinished} />
                                                    </DialogContent>
                                                </Dialog>

                                                <Button variant="ghost" size="icon" onClick={() => handleDelete(cat.id)}>
                                                    <Trash className="h-4 w-4 text-destructive" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
