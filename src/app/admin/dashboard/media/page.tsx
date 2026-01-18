import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Image } from 'lucide-react';

export const metadata = {
    title: 'Media Library'
}

export default function MediaPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Media Library</CardTitle>
        <CardDescription>Manage your uploaded images and media.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 text-center border-2 border-dashed border-muted-foreground/30 rounded-lg p-12 min-h-[400px]">
            <div className="bg-muted p-4 rounded-full">
                <Image className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold">Media Library is Under Construction</h3>
            <p className="text-muted-foreground">
                This feature will allow you to upload and manage your images directly.
                <br />
                For now, please continue using image URLs in the post editor.
            </p>
        </div>
      </CardContent>
    </Card>
  );
}
