"use client"
import Link from "next/link"
import { Button } from "../../ui/button"
import SearchInput from "./SearchInput"
import ToggleMode from "./ToggleMode"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs"

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { isSignedIn,isLoaded } = useUser();
    if(!isLoaded) return null;
    return (
        <div className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center gap-8">
                        <Link href="" className="flex items-center space-x-2">
                            <span className="font-bold text-2xl">
                                <span className="bg-linear-to-r from-purple-600 to bg-indigo-600
                            dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent">Byte</span>
                                <span className="text-foreground">Code</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link href={"/about"} className="text-sm font-medium text-foreground transition-colors hover:text-foreground">About</Link>
                        <Link href={"/tutorial"} className="text-sm font-medium text-foreground transition-colors hover:text-foreground">Tutorial</Link>
                        <Link href={"/articles"} className="text-sm font-medium text-foreground transition-colors hover:text-foreground">Articles</Link>
                        <Link href={"/dashboard"} className="text-sm font-medium text-foreground transition-colors hover:text-foreground">Dashboard</Link>
                    </div>

                    {/* Right Section */}
                    <div className="flex items-center gap-4">
                        <SearchInput />
                        <ToggleMode />

                        {/* User actions */}




                        {
                            isSignedIn ? (
                                <UserButton />
                            ) : (
                                <div className="hidden md:flex items-center gap-2">
                                    <SignInButton>
                                        <Button className="cursor-pointer">Login</Button>
                                    </SignInButton>

                                    <SignUpButton>
                                        <Button className="cursor-pointer">Signup</Button>
                                    </SignUpButton>
                                </div>
                            )
                        }


                    </div>

                    {/* Mobile Menu Button */}
                    <Button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} variant={'ghost'} size={'icon'} className="cursor-pointer md:hidden text-muted-foreground hover:text-foreground">
                        {
                            isMobileMenuOpen ? (<X className="w-5 h-5" />) : (<Menu className="w-5 h-5" />)
                        }
                    </Button>

                </div>
            </div>
            {/* Mobile Menu */}
            {
                isMobileMenuOpen && (
                    <div className="md:hidden border-t bg-background">
                        <div className="container mx-auto px-4 py-4 flex flex-col gap-4">

                            <Link
                                href="/about"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-sm font-medium hover:text-primary"
                            >
                                About
                            </Link>

                            <Link
                                href="/tutorial"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-sm font-medium hover:text-primary"
                            >
                                Tutorial
                            </Link>

                            <Link
                                href="/articles"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-sm font-medium hover:text-primary"
                            >
                                Articles
                            </Link>

                            <Link
                                href="/dashboard"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-sm font-medium hover:text-primary"
                            >
                                Dashboard
                            </Link>

                            <div className="gap-2 pt-2">
                                <SignInButton>
                                    <Button variant={'outline'} className="w-full mb-2">Login</Button>
                                </SignInButton>

                                <SignUpButton>
                                    <Button className="w-full">Signup</Button>
                                </SignUpButton>
                            </div>

                        </div>
                    </div>
                )
            }

        </div >
    )
}
export default Navbar