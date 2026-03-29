"use client"
import dynamic from "next/dynamic"
import React, { startTransition } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { useActionState, useState } from "react"
import { Button } from "../ui/button"
import 'react-quill-new/dist/quill.snow.css';
import type { Articles } from "@prisma/client";
import Image from "next/image";
import { editArticle } from "@/actions/edit-article";

const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

type EditArticleProps = {
    article:Articles;
}

const EditArticlePage: React.FC<EditArticleProps> = ({article}) => {
    const [content, setContent] = useState(article.content);
    const [formState, action, isPending] = useActionState(editArticle.bind(null,article.id), { errors: {} })
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        formData.append("content",content);
        startTransition(()=>{
            action(formData)
        })
    }
    return (
        <div className="max-w-4xl mx-auto p-6">
            <Card>
                <CardHeader>
                    <CardTitle>Edit Article</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Input defaultValue={article.title} type="text" name="title" placeholder="Enter a article title" />
                            {formState.errors.title && <span className="text-red-600 text-sm">{formState.errors.title}</span>}
                        </div>
                        <div className="space-y-2">
                            <Label>Category</Label>
                            <select defaultValue={article.category} name="category" id="category" className="flex h-10 w-full border text-gray-500 rounded-md">
                                <option value="">Select category</option>
                                <option value="technology">Technology</option>
                                <option value="programming">Programming</option>
                                <option value="web development">Web development</option>
                            </select>
                            {formState.errors.category && <span className="text-red-600 text-sm">{formState.errors.category}</span>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="featuredImage">Featured Image</Label>
                            <Input type="file" id="featuredImage" name="featuredImage" accept="image/*" />
                            {
                                article.featuredImage && (
                                     <Image src={article.featuredImage} alt="featured-image" height={100} width={100} className="w-48 h-32 object-cover rounded-md"/>
                                )
                            }
                        </div>
                        <div className="space-y-2">
                            <Label>Content</Label>
                            <ReactQuill theme="snow" value={content} onChange={setContent} />
                            {formState.errors.content && <span className="text-red-600 text-sm">{formState.errors.content[0]}</span>}
                        </div>
                        <div>
                            <div className="flex justify-end gap-4">
                                <Button className="cursor-pointer" variant={'outline'}>Cancel</Button>
                                <Button className="cursor-pointer" disabled={isPending} type="submit"> {
                                    isPending ? "Loading..." : "Edit"
                                }</Button>

                            </div>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
export default EditArticlePage