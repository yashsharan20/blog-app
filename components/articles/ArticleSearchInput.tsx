"use client"
import { Search } from "lucide-react"
import { Input } from "../ui/input"
import { searchAction } from "@/actions/search";
import { useSearchParams } from "next/navigation";

const ArticleSearchInput = () =>{
    const searchParams = useSearchParams();
    return (
        <form action={searchAction} className="mx-auto max-w-2xl">
            <div className="relative">
                <Search className="w-5 h-5 absolute left-3 md:top-1/2 -md:translate-y-1/10 top-1.5"/>
                <Input defaultValue={searchParams.get('search') || ""} type="text" name="search" className="w-full pl-10 pr-4 text-lg" placeholder="Search articles..."/>
            </div>
        </form>
    )
}
export default ArticleSearchInput