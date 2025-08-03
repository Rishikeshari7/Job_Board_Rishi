"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, MapPin, Building, TrendingUp } from "lucide-react"

interface JobStatsProps {
  totalJobs: number
  jobsByType: Record<string, number>
  jobsByCategory: Record<string, number>
  topLocations: Array<{ location: string; count: number }>
}

export function JobStatsComponent({ totalJobs, jobsByType, jobsByCategory, topLocations }: JobStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Total Jobs */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
          <Briefcase className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalJobs}</div>
          <p className="text-xs text-muted-foreground">Active job listings</p>
        </CardContent>
      </Card>

      {/* Remote Jobs */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Remote Jobs</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{jobsByType.REMOTE || 0}</div>
          <p className="text-xs text-muted-foreground">
            {totalJobs > 0 ? Math.round(((jobsByType.REMOTE || 0) / totalJobs) * 100) : 0}% of all jobs
          </p>
        </CardContent>
      </Card>

      {/* Top Category */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Top Category</CardTitle>
          <Building className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {Object.keys(jobsByCategory).length > 0
              ? Object.entries(jobsByCategory).sort(([, a], [, b]) => b - a)[0]?.[1] || 0
              : 0}
          </div>
          <p className="text-xs text-muted-foreground">
            {Object.keys(jobsByCategory).length > 0
              ? Object.entries(jobsByCategory)
                  .sort(([, a], [, b]) => b - a)[0]?.[0]
                  ?.replace("_", " ") || "N/A"
              : "N/A"}
          </p>
        </CardContent>
      </Card>

      {/* Top Location */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Top Location</CardTitle>
          <MapPin className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{topLocations[0]?.count || 0}</div>
          <p className="text-xs text-muted-foreground">{topLocations[0]?.location || "N/A"}</p>
        </CardContent>
      </Card>
    </div>
  )
}
