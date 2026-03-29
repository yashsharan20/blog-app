import AllArticlePage from "@/components/articles/AllArticlePage"
import ArticleSearchInput from "@/components/articles/ArticleSearchInput"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { fetchArticleByQuery } from "@/lib/query/fetch-article-by-query"
import Link from "next/link"
import { Suspense } from "react"

type SearchPageProps = {
    searchParams:Promise<{search?:string,page?:string}>
}

const ITEMS_PER_PAGE=3;

const page:React.FC<SearchPageProps> = async ({searchParams}) =>{
    const searchText = (await searchParams).search || "";
    const currentPage = Number((await searchParams).page) || 1;
    const skip = (currentPage - 1)*ITEMS_PER_PAGE;
    const take = ITEMS_PER_PAGE;
    const {articles,total} = await fetchArticleByQuery(searchText,skip,take);
    const totalPages = Math.ceil(total/ITEMS_PER_PAGE);
    return (
        <div className="min-h-screen bg-background">
            <main className="container mx-auto px-4 py-12 sm:px-6 lg:text-5xl">
                {/* page header */}
                <div className="mb-12 space-y-6 text-center">
                    <h1 className="text-4xl font-bold sm:text-4xl">All Articles</h1>
                    {/* Search Bar */}
                    <ArticleSearchInput/>
                </div>

                {/* All Article card */}

                <Suspense fallback={<AllArticlePageSkeleton/>}><AllArticlePage articles={articles}/></Suspense>

                {/* pagination */}

                <div className="mt-12 flex justify-center gap-2">
                    <Link  href={`?search=${searchText}&page=${currentPage-1}`} passHref>
                    <Button disabled={currentPage === 1} variant={'ghost'} className="cursor-pointer size-sm">Prev</Button></Link>
                    {
                        Array.from({length:totalPages}).map((_,index)=>(
                           <Link key={index} href={`?search=${searchText}&page=${index+1}`} passHref>
                             <Button variant={`${currentPage === index+1 ? 'destructive':'ghost'}`} className="cursor-pointer size-sm">{index+1}</Button>
                           </Link>
                        ))
                    }
             
                    <Link href={`?search=${searchText}&page=${currentPage+1}`} passHref>
                    <Button disabled={currentPage === totalPages} variant={'ghost'} className="cursor-pointer size-sm">Next</Button></Link>
                </div>

            </main>
        </div>
    )
}
export default page


 export const AllArticlePageSkeleton = () => {
    return (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
                <Card
                    key={index}
                    className="group cursor-pointer relative overflow-hidden transition-all"
                >
                    <div className="p-6 animate-pulse">
                        
                        {/* Image Skeleton */}
                        <div className="relative mb-4 h-48 w-full rounded-xl bg-gray-200 dark:bg-gray-700"></div>

                        {/* Category Skeleton */}
                        <div className="h-5 w-24 bg-gray-200 dark:bg-gray-700 rounded mb-3"></div>

                        {/* Title Skeleton */}
                        <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                        <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded"></div>

                        {/* Author + Date */}
                        <div className="mt-6 flex items-center justify-between">
                            
                            <div className="flex items-center gap-3">
                                {/* Avatar */}
                                <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700"></div>

                                {/* Author name */}
                                <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
                            </div>

                            {/* Date */}
                            <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    )
}