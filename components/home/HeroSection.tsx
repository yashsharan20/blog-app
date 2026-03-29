import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import Image from "next/image"

const HeroSection = () => {
    return (
        <section className="relative min-h-150 w-full overflow-hidden bg-linear-to-br from-purple-600 via-indigo-950 to-indigo-950">
            {/* Gradient overlay */}
            <div className="absoulte inset-0 before:absolute before:left-1/4 before:top-0 before:h-125 before:w-125 before:rounded-full before:bg-gradeint-to-r before:from-violet-600/20 before:to-indigo-600/20 before:blur-3xl">
                <div className="container relative mx-auto flex h-full flex-col items-center justify-center px-4 py-24 md:flex-row md:py-32">
                    <div className="flex-1 space-y-8 text-center md:text-left">
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">Explore the World Through
                            <span className="bg-linear-to-r from-violet-100 bg-clip-text text-transparent">{" "}Words</span>
                        </h1>
                        <p className="mx-auto max-w-2xl text-lg text-gray-300 md:text-xl">Discover insightfull articles, thought-provoking stories, and expert perspectives on technology, lifestyle and innovation.</p>
                        <div className="flex flex-col items-center gap-4 sm:flex-row md:justify-start">
                              <Button variant={'outline'} className="rounded-full cursor-pointer">Start Reading</Button>
                            <Button variant={'outline'} className="rounded-full cursor-pointer">Explore Topics</Button>
                        </div>

                        <div className="grid grid-cols-3 gap-4 pt-8 text-white md:mx-w-md">
                            <div className="space-y-2">
                                <div className="text-2xl font-bold">1k +</div>
                                <div className="text-sm text-gray-400">Published articles</div>
                            </div>
                            <div className="space-y-2">
                                <div className="text-2xl font-bold">50 +</div>
                                <div className="text-sm text-gray-400">Expert Writers</div>
                            </div>
                            <div className="space-y-2">
                                <div className="text-2xl font-bold">10M +</div>
                                <div className="text-sm text-gray-400">Monthly Readers</div>
                            </div>
                        </div>
                    </div>

                    {/* Image Frame */}
                    <div className="mt-12 flex-1 md:mt-0">
                        <div className={cn("relative mx-auto w-64 h-64 rounded-2xl overflow-hidden", "bg-graident-to-br from-white/5 to transparent", "border border-primary/20 backdrop:blur-lg", "shadow-2xl shadow-indigo-500/10")}>
                            <Image alt="banner" src="https://images.unsplash.com/photo-1774112168823-63b5842067a1?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" fill className="object-cover"/>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
export default HeroSection