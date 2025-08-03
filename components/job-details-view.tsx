"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MapPin,
  Building,
  Calendar,
  IndianRupee,
  Users,
  Eye,
  Share2,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import DOMPurify from "dompurify"
import { HtmlContent } from "./ui/HtmlContent"
import Header from "./header"

interface Job {
  id: string
  title: string
  company: string
  location: string
  type: string
  category: string
  description: string
  requirements?: string
  benefits?: string
  salaryMin?: number
  salaryMax?: number
  experience: string
  companyLogo?: string
  companySize?: string
  applicationUrl?: string
  views: number
  postedAt: string
}

interface JobDetailsViewProps {
  job: Job
}

export function JobDetailsView({ job }: JobDetailsViewProps) {
  const router = useRouter()
  const [isBookmarked, setIsBookmarked] = useState(() => {
    if (typeof window !== "undefined") {
      const bookmarks = JSON.parse(localStorage.getItem("bookmarkedJobs") || "[]")
      return bookmarks.includes(job.id)
    }
    return false
  })

  const formatSalary = (min?: number, max?: number) => {
    if (!min && !max) return "Salary not specified"
    if (min && max) return ` ₹${min.toLocaleString()} -  ₹${max.toLocaleString()}`
    if (min) return `From  ₹${min.toLocaleString()}`
    if (max) return `Up to  ₹${max.toLocaleString()}`
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "remote":
        return "bg-green-100 text-green-800"
      case "onsite":
        return "bg-blue-100 text-blue-800"
      case "hybrid":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      ENGINEERING: "bg-blue-100 text-blue-800",
      DESIGN: "bg-pink-100 text-pink-800",
      MARKETING: "bg-orange-100 text-orange-800",
      SALES: "bg-green-100 text-green-800",
      PRODUCT: "bg-purple-100 text-purple-800",
      DATA: "bg-indigo-100 text-indigo-800",
      FINANCE: "bg-yellow-100 text-yellow-800",
      HR: "bg-red-100 text-red-800",
      OPERATIONS: "bg-gray-100 text-gray-800",
      CUSTOMER_SUCCESS: "bg-teal-100 text-teal-800",
      OTHER: "bg-gray-100 text-gray-800",
    }
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  const handleBookmark = () => {
    const bookmarks = JSON.parse(localStorage.getItem("bookmarkedJobs") || "[]")
    if (isBookmarked) {
      const updated = bookmarks.filter((id: string) => id !== job.id)
      localStorage.setItem("bookmarkedJobs", JSON.stringify(updated))
    } else {
      bookmarks.push(job.id)
      localStorage.setItem("bookmarkedJobs", JSON.stringify(bookmarks))
    }
    setIsBookmarked(!isBookmarked)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${job.title} at ${job.company}`,
          text: job.description.slice(0, 100) + "...",
          url: window.location.href,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      // You could add a toast notification here
    }
  }

  return (
    <div className="min-h-screen  bg-gray-50">
      {/* Header */}
      <Header />
      <header className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8">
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-2xl font-bold text-gray-900 mb-2">{job.title}</CardTitle>
                    <div className="flex items-center gap-2 text-lg text-gray-600 mb-4">
                      <Building className="h-5 w-5" />
                      <span className="font-medium">{job.company}</span>
                      {job.companySize && (
                        <>
                          <span>•</span>
                          <span className="text-sm">{job.companySize}</span>
                        </>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge className={getTypeColor(job.type)}>
                        {job.type.charAt(0) + job.type.slice(1).toLowerCase()}
                      </Badge>
                      <Badge className={getCategoryColor(job.category)}>{job.category.replace("_", " ")}</Badge>
                      <Badge variant="outline">
                        {job.experience.charAt(0) + job.experience.slice(1).toLowerCase()} Level
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={handleBookmark}>
                      {isBookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleShare}>
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Job Description */}
            <Card >
              <CardHeader>
                <CardTitle>Job Description</CardTitle>

              </CardHeader>
              <CardContent className="flex max-w-fit overflow-auto thin-scrollbar text-gray-700 leading-relaxed">
                {/* <div
                  className="text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: }}
                /> */}
                <HtmlContent className="text-gray-700 leading-relaxed " content={job.description} />
              </CardContent>
            </Card>

            {/* Requirements */}
            {job.requirements && (
              <Card>
                <CardHeader>
                  <CardTitle>Requirements</CardTitle>
                </CardHeader>

                <CardContent className="flex max-w-fit overflow-auto whitespace-pre-line thin-scrollbar text-gray-700 leading-relaxed">
                  <HtmlContent className="text-gray-700 leading-relaxed " content={job.requirements} />
                </CardContent>
              </Card>

            )}

            {/* Benefits */}
            {job.benefits && (
              <Card>
                <CardHeader>
                  <CardTitle>Benefits</CardTitle>
                </CardHeader>
                <CardContent className="flex max-w-fit overflow-auto whitespace-pre-line thin-scrollbar text-gray-700 leading-relaxed">
                  <HtmlContent className="text-gray-700 leading-relaxed " content={job.benefits} />
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Card */}
            <Card>
              <CardHeader>
                <CardTitle>Apply for this job</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {job.applicationUrl ? (
                  <Button asChild className="w-full">
                    <a href={job.applicationUrl} target="_blank" rel="noopener noreferrer">
                      Apply Now
                      <ExternalLink className="h-4 w-4 ml-2" />
                    </a>
                  </Button>
                ) : (
                  <Button className="w-full" disabled>
                    Application URL Not Available
                  </Button>
                )}
                <p className="text-sm text-gray-600 text-center">
                  You'll be redirected to the company's application page
                </p>
              </CardContent>
            </Card>

            {/* Job Details */}
            <Card>
              <CardHeader>
                <CardTitle>Job Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{job.location}</span>
                </div>

                <div className="flex items-center gap-3">
                  <IndianRupee className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{formatSalary(job.salaryMin, job.salaryMax)}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">Posted on {formatDate(job.postedAt)}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Eye className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{job.views} views</span>
                </div>

                {job.companySize && (
                  <div className="flex items-center gap-3">
                    <Users className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{job.companySize}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Similar Jobs */}
            <Card>
              <CardHeader>
                <CardTitle>Similar Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Link href="/" className="block p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                    <h4 className="font-medium text-sm">Frontend Developer</h4>
                    <p className="text-xs text-gray-600">TechCorp • Remote</p>
                  </Link>
                  <Link href="/" className="block p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                    <h4 className="font-medium text-sm">Senior React Developer</h4>
                    <p className="text-xs text-gray-600">StartupXYZ • Hybrid</p>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
