import React from 'react'
import { Briefcase } from 'lucide-react'
import Link from 'next/link'
const Footer = () => {
  return (
     <footer className="bg-white border-t mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center text-gray-600">
          <div className="flex items-center gap-2 mb-4 sm:mb-0">
            <Briefcase className="h-6 w-6 text-blue-600" />
            <span className="text-lg font-semibold text-gray-800">JobBoard</span>
          </div>
          <div className="flex gap-6 text-sm">
            <Link href="/" className="hover:text-gray-900">Home</Link>
            <Link href="/bookmarks" className="hover:text-gray-900">Bookmarks</Link>
            <Link href="/add-job" className="hover:text-gray-900">Post Job</Link>
           
          </div>
        </div>
        <div className="mt-4 text-center text-xs text-gray-400 space-y-1">
          <p>© {new Date().getFullYear()} JobBoard. All rights reserved.</p>
          <p>Created by <Link href="https://me.rishikeshari.com/" className="text-blue-600 font-medium">Rishi Keshari 💗</Link></p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
