import Link from "next/link"
import { PlusCircle, MoreHorizontal } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getPosts, getCategoryById } from "@/lib/data"
import { removePost } from "@/lib/actions"

export const metadata = {
    title: 'Manage Posts'
}

function DeletePostButton({ id }: { id: string }) {
  const deletePostWithId = removePost.bind(null, id)
  return (
    <form action={deletePostWithId}>
      <button type="submit" className="w-full text-left">
        <DropdownMenuItem>Delete</DropdownMenuItem>
      </button>
    </form>
  )
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>Posts</CardTitle>
                <CardDescription>
                Manage your posts. Add, edit, or delete them.
                </CardDescription>
            </div>
            <div className="flex items-center gap-2">
                <Button size="sm" asChild>
                    <Link href="/admin/dashboard/posts/new">
                        <PlusCircle className="h-4 w-4 mr-2" />
                        Add New Post
                    </Link>
                </Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Category</TableHead>
              <TableHead className="hidden md:table-cell">Created at</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.map(async (post) => {
              const category = await getCategoryById(post.categoryId);
              return (
              <TableRow key={post.id}>
                <TableCell className="font-medium">{post.title}</TableCell>
                <TableCell>
                  <Badge variant={post.status === "published" ? "default" : "outline"}>
                    {post.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {category?.name || 'N/A'}
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {new Date(post.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem asChild>
                          <Link href={`/admin/dashboard/posts/${post.id}/edit`}>Edit</Link>
                      </DropdownMenuItem>
                      <DeletePostButton id={post.id} />
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )})}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter>
        <div className="text-xs text-muted-foreground">
          Showing <strong>1-{posts.length}</strong> of <strong>{posts.length}</strong>{" "}
          posts
        </div>
      </CardFooter>
    </Card>
  )
}
