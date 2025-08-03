import React from 'react'
import { Plus, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const Header = () => {
    return (
        <header className="bg-white border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-2">
                        <Briefcase className="h-8 w-8 text-blue-600" />
                        <h1 className="text-2xl font-bold text-gray-900">JobBoard</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center mb-4">

                        </div>
                        <Button
                            variant="outline"

                            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                        >
                            <Link href="/bookmarks" className="text-gray-600 hover:text-gray-900">
                                My Bookmarks
                            </Link>
                        </Button>
                        <Link href="/add-job">
                            <Button className="flex items-center gap-2">
                                <Plus className="h-4 w-4" />
                                Post Job
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
