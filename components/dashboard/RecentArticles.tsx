"use client"
import Link from "next/link"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { Prisma } from "@prisma/client";
import { useTransition } from "react"
import { deleteArticle } from "@/actions/delete-article"

type RecentArticlesProps = {
    articles: Prisma.ArticlesGetPayload<{
        include: {
            comments: true,
            author: {
                select: {
                    name: true,
                    email: true,
                    imageUrl: true
                }
            }
        }
    }>[];
}

const RecentArticles: React.FC<RecentArticlesProps> = ({ articles }) => {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle>Recent Articles</CardTitle>
                    <Button className="cursor-pointer text-muted-foreground" variant={'ghost'} size="sm">View All →</Button>
                </div>
            </CardHeader>
            {
                !articles.length ? (<CardContent>No article found</CardContent>) : (
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Comments</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {
                                    articles.map((article) => (
                                        <TableRow key={article.id}>
                                            <TableCell>{article.title}</TableCell>
                                            <TableCell>
                                                <span><Badge variant={'secondary'} className="rounded-full bg-green-100 text-green-800">Published</Badge></span>
                                            </TableCell>
                                            <TableCell>{article.comments.length}</TableCell>
                                            <TableCell>{article.createdAt.toDateString()}</TableCell>
                                            <TableCell>
                                                <div className="flex gap-2">
                                                    <Link href={`/dashboard/articles/${article.id}/edit`}>
                                                        <Button className="cursor-pointer" variant={'ghost'} size={'sm'}>Edit</Button>
                                                    </Link>
                                                    <DeleteButton articleId={article.id} />
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                }

                            </TableBody>
                        </Table>
                    </CardContent>
                )
            }
        </Card>
    )
}
export default RecentArticles

type DeleteButtonProps = {
    articleId:string
}

const DeleteButton :React.FC<DeleteButtonProps> = ({articleId}) => {
    const[isPending,startTransition] = useTransition();
    return (
        <form action={()=>{
            startTransition(async()=>{
                await deleteArticle(articleId)
            });
        }}>
            <Button disabled={isPending} className="cursor-pointer" variant={'ghost'} size={'sm'} type="submit">
             {isPending ? "Loading...":"Delete"}</Button>
        </form>
    )
}