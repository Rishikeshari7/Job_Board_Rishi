"use client"

import { useState, useEffect } from "react"
import { JobCard } from "@/components/job-card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Briefcase, Bookmark } from "lucide-react"
import Link from "next/link"
import Header from "@/components/header"
import { useRouter } from "next/navigation"
interface Job {
  id: string
  title: string
  company: string
  location: string
  type: string
  category: string
  description: string
  salaryMin?: number
  salaryMax?: number
  experience: string
  views: number
  postedAt: string
}

export default function BookmarksPage() {
  const [bookmarkedJobs, setBookmarkedJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter();
  useEffect(() => {
    const fetchBookmarkedJobs = async () => {
      const bookmarkIds = JSON.parse(localStorage.getItem("bookmarkedJobs") || "[]")

      if (bookmarkIds.length === 0) {
        setLoading(false)
        return
      }

      try {
        // Fetch all jobs and filter by bookmarked IDs
        const response = await fetch("/api/jobs")
        if (response.ok) {
          const allJobs = await response.json()
          const bookmarked = allJobs.filter((job: Job) => bookmarkIds.includes(job.id))
          setBookmarkedJobs(bookmarked)
        }
      } catch (error) {
        console.error("Error fetching bookmarked jobs:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchBookmarkedJobs()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}

      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Briefcase className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">JobBoard</h1>
            </div>
            <div className="flex items-center gap-2 ml-6">
              <Bookmark className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">My Bookmarks</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 pt-4">
        <div className="flex items-center mb-4">

          <Button
            variant="secondary"
            className="flex items-center gap-2 my-2 mb-4 text-gray-600 hover:text-gray-900"
          >
            <Link href="/" className="text-gray-600 flex items-center gap-2 hover:text-gray-900">
              <ArrowLeft className="h-4 w-4" />
              Back to Jobs
            </Link>
          </Button>
        </div>
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {loading
                ? "Loading..."
                : `${bookmarkedJobs.length} Bookmarked Job${bookmarkedJobs.length !== 1 ? "s" : ""}`}
            </h2>
            <p className="text-gray-600">Jobs you've saved for later</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white p-6 rounded-lg border animate-pulse">
                  <div className="h-6 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-20 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : bookmarkedJobs.length === 0 ? (
            <div className="text-center py-12">
              <Bookmark className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No bookmarked jobs yet</h3>
              <p className="text-gray-600 mb-6">Start browsing jobs and bookmark the ones you're interested in!</p>
              <Link href="/">
                <Button>
                  <Briefcase className="h-4 w-4 mr-2" />
                  Browse Jobs
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookmarkedJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
