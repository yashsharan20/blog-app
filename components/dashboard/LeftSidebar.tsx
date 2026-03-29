"use client"
import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "../ui/sheet"
import { BarChart, FileText, LayoutDashboard, MessageCircle, Settings } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const LeftSidebar = () => {
    const [isOpen,setIsOpen] = useState(false);
    return (
        <div>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                    <Button variant={'outline'} className="md:hidden m-4">
                        <LayoutDashboard className="h-5 w-5" />
                    </Button>
                </SheetTrigger>
                <SheetContent side={'left'} className="w-62.5">
                    <DashboardSidebar />
                </SheetContent>
            </Sheet>
            <div className="hidden md:block h-screen w-62.5 border-r bg-background">
                <DashboardSidebar/>
            </div>
        </div>
    )
}

export default LeftSidebar;

const DashboardSidebar = () => {
    return (
        <div className="h-full px-4 py-6">
            <div className="flex items-center gap-2 mb-8 px-2">
                <Link href={"/"}>
                    <span>ByteCode</span>
                </Link>
            </div>

            <nav>
                <Link href="/dashboard">
                    <Button variant={"ghost"} className="w-full cursor-pointer justify-start">
                        <LayoutDashboard className="w-5 h-5 mr-2" />
                        Overview</Button>
                </Link>
                <Link href="/dashboard/articles/create">
                    <Button variant={"ghost"} className="w-full cursor-pointer justify-start">
                        <FileText className="w-5 h-5 mr-2" />
                        Articles
                    </Button>
                </Link>
                <Link href="/dashboard">
                    <Button variant={"ghost"} className="w-full cursor-pointer justify-start">
                        <MessageCircle className="w-5 h-5 mr-2" />
                        Comemnts
                    </Button>
                </Link>
                   <Link href="/dashboard">
                    <Button variant={"ghost"} className="w-full cursor-pointer justify-start">
                        <BarChart className="w-5 h-5 mr-2" />
                        Analytics
                    </Button>
                </Link>
                   <Link href="/dashboard">
                    <Button variant={"ghost"} className="w-full cursor-pointer justify-start">
                        <Settings className="w-5 h-5 mr-2" />
                        Settings
                    </Button>
                </Link>
            </nav>

        </div>
    )
}
