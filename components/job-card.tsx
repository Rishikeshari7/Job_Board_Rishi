"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Building, Calendar, DollarSign, Eye, Bookmark, BookmarkCheck, IndianRupee } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"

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

interface JobCardProps {
  job: Job
}

export function JobCard({ job }: JobCardProps) {
  const [isBookmarked, setIsBookmarked] = useState(false)

  useEffect(() => {
    const bookmarks = JSON.parse(localStorage.getItem("bookmarkedJobs") || "[]")
    setIsBookmarked(bookmarks.includes(job.id))
  }, [job.id])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 1) return "1 day ago"
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }

  const formatSalary = (min?: number, max?: number) => {
    if (!min && !max) return null
    if (min && max) return ` ₹${min.toLocaleString()} -  ₹${max.toLocaleString()}`
    if (min) return `From  ₹${min.toLocaleString()}`
    if (max) return `Up to  ₹${max.toLocaleString()}`
  }

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "remote":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      case "onsite":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200"
      case "hybrid":
        return "bg-purple-100 text-purple-800 hover:bg-purple-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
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

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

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

  return (
    <Link href={`/jobs/${job.id}`}>
      <Card className="hover:shadow-md transition-all duration-200 cursor-pointer group">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1">
              <CardTitle className="text-xl font-semibold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors">
                {job.title}
              </CardTitle>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge className={getTypeColor(job.type)}>{job.type.charAt(0) + job.type.slice(1).toLowerCase()}</Badge>
                <Badge className={getCategoryColor(job.category)}>{job.category.replace("_", " ")}</Badge>
                <Badge variant="outline" className="text-xs">
                  {job.experience.charAt(0) + job.experience.slice(1).toLowerCase()}
                </Badge>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBookmark}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              {isBookmarked ? <BookmarkCheck className="h-4 w-4 text-blue-600" /> : <Bookmark className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2 text-gray-600">
            <Building className="h-4 w-4" />
            <span className="font-medium">{job.company}</span>
          </div>

          <div className="flex items-center gap-2 text-gray-600">
            <MapPin className="h-4 w-4" />
            <span>{job.location}</span>
          </div>

          {formatSalary(job.salaryMin, job.salaryMax) && (
            <div className="flex items-center gap-2 text-gray-600">
              <IndianRupee className="h-4 w-4" />
              <span className="font-medium text-green-600">{formatSalary(job.salaryMin, job.salaryMax)}</span>
            </div>
          )}

          <div className="flex items-center justify-between text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(job.postedAt)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              <span>{job.views} views</span>
            </div>
          </div>

          {/* <p className="text-gray-700 text-sm leading-relaxed mt-3 line-clamp-2">{job.description}</p> */}
          <div className="text-gray-700 text-sm leading-relaxed mt-3 line-clamp-2" dangerouslySetInnerHTML={{ __html: job.description }}/>
        </CardContent>
      </Card>
    </Link>
  )
}
