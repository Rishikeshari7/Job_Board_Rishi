"use client"

import { useState, useEffect } from "react"
import { JobCard } from "@/components/job-card"
import { JobFilters } from "@/components/job-filters"
import { JobStatsComponent } from "@/components/job-stats"
import { Briefcase,Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"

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

interface JobStats {
  totalJobs: number
  jobsByType: Record<string, number>
  jobsByCategory: Record<string, number>
  topLocations: Array<{ location: string; count: number }>
}

export default function HomePage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [stats, setStats] = useState<JobStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [location, setLocation] = useState("")
  const [type, setType] = useState("all")
  const [category, setCategory] = useState("all")
  const [experience, setExperience] = useState("all")
  const [salaryRange, setSalaryRange] = useState("all")
  const [sortBy, setSortBy] = useState("newest")

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchQuery) params.append("search", searchQuery)
      if (location) params.append("location", location)
      if (type !== "all") params.append("type", type)
      if (category !== "all") params.append("category", category)
      if (experience !== "all") params.append("experience", experience)
      if (salaryRange !== "all") params.append("salaryRange", salaryRange)
      if (sortBy) params.append("sortBy", sortBy)

      const response = await fetch(`/api/jobs?${params.toString()}`)
      if (response.ok) {
        const data = await response.json()
        setJobs(data)
      }
    } catch (error) {
      console.error("Error fetching jobs:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/jobs/stats")
      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error("Error fetching stats:", error)
    }
  }

  useEffect(() => {
    fetchJobs()
  }, [searchQuery, location, type, category, experience, salaryRange, sortBy])

  useEffect(() => {
    fetchStats()
  }, [])

  const clearFilters = () => {
    setSearchQuery("")
    setLocation("")
    setType("all")
    setCategory("all")
    setExperience("all")
    setSalaryRange("all")
    setSortBy("newest")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header/>
      

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Stats */}
          {stats && (
            <JobStatsComponent
              totalJobs={stats.totalJobs}
              jobsByType={stats.jobsByType}
              jobsByCategory={stats.jobsByCategory}
              topLocations={stats.topLocations}
            />
          )}

          {/* Filters */}
          <JobFilters
            searchQuery={searchQuery}
            location={location}
            type={type}
            category={category}
            experience={experience}
            salaryRange={salaryRange}
            sortBy={sortBy}
            onSearchChange={setSearchQuery}
            onLocationChange={setLocation}
            onTypeChange={setType}
            onCategoryChange={setCategory}
            onExperienceChange={setExperience}
            onSalaryRangeChange={setSalaryRange}
            onSortByChange={setSortBy}
            onClearFilters={clearFilters}
          />

          {/* Job Listings */}
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {loading ? "Loading..." : `${jobs.length} Job${jobs.length !== 1 ? "s" : ""} Found`}
              </h2>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white p-6 rounded-lg border animate-pulse">
                    <div className="h-6 bg-gray-200 rounded mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-20 bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-12">
                <Briefcase className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-600 mb-6">
                  {searchQuery ||
                  location ||
                  type !== "all" ||
                  category !== "all" ||
                  experience !== "all" ||
                  salaryRange !== "all"
                    ? "Try adjusting your filters to see more results."
                    : "Be the first to post a job on our platform!"}
                </p>
                <div className="flex gap-4 justify-center">
                  {(searchQuery ||
                    location ||
                    type !== "all" ||
                    category !== "all" ||
                    experience !== "all" ||
                    salaryRange !== "all") && (
                    <Button variant="outline" onClick={clearFilters}>
                      Clear Filters
                    </Button>
                  )}
                  <Link href="/add-job">
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Post a Job
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      
    </div>
  )
}
