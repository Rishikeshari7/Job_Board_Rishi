"use client"

import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { MapPin, Search, Filter, X } from "lucide-react"

interface JobFiltersProps {
  searchQuery: string
  location: string
  type: string
  category: string
  experience: string
  salaryRange: string
  sortBy: string
  onSearchChange: (search: string) => void
  onLocationChange: (location: string) => void
  onTypeChange: (type: string) => void
  onCategoryChange: (category: string) => void
  onExperienceChange: (experience: string) => void
  onSalaryRangeChange: (range: string) => void
  onSortByChange: (sort: string) => void
  onClearFilters: () => void
}

export function JobFilters({
  searchQuery,
  location,
  type,
  category,
  experience,
  salaryRange,
  sortBy,
  onSearchChange,
  onLocationChange,
  onTypeChange,
  onCategoryChange,
  onExperienceChange,
  onSalaryRangeChange,
  onSortByChange,
  onClearFilters,
}: JobFiltersProps) {
  const hasActiveFilters =
    searchQuery || location || type !== "all" || category !== "all" || experience !== "all" || salaryRange !== "all"

  return (
    <div className="bg-white p-6 rounded-lg border shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <Filter className="h-5 w-5" />
          Filter & Search Jobs
        </h2>
        {hasActiveFilters && (
          <Button variant="outline" size="sm" onClick={onClearFilters}>
            <X className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {/* Search */}
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="search" className="text-sm font-medium text-gray-700">
            Search Jobs
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              id="search"
              type="text"
              placeholder="Search by title, company, or keywords..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Location */}
        <div className="space-y-2">
          <Label htmlFor="location" className="text-sm font-medium text-gray-700">
            Location
          </Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              id="location"
              type="text"
              placeholder="Enter location..."
              value={location}
              onChange={(e) => onLocationChange(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Sort By */}
        <div className="space-y-2">
          <Label htmlFor="sort" className="text-sm font-medium text-gray-700">
            Sort By
          </Label>
          <Select value={sortBy} onValueChange={onSortByChange}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="company">Company A-Z</SelectItem>
              <SelectItem value="title">Job Title A-Z</SelectItem>
              <SelectItem value="views">Most Viewed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Job Type */}
        <div className="space-y-2">
          <Label htmlFor="type" className="text-sm font-medium text-gray-700">
            Job Type
          </Label>
          <Select value={type} onValueChange={onTypeChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select job type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="remote">Remote</SelectItem>
              <SelectItem value="onsite">Onsite</SelectItem>
              <SelectItem value="hybrid">Hybrid</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Category */}
        <div className="space-y-2">
          <Label htmlFor="category" className="text-sm font-medium text-gray-700">
            Category
          </Label>
          <Select value={category} onValueChange={onCategoryChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="engineering">Engineering</SelectItem>
              <SelectItem value="design">Design</SelectItem>
              <SelectItem value="marketing">Marketing</SelectItem>
              <SelectItem value="sales">Sales</SelectItem>
              <SelectItem value="product">Product</SelectItem>
              <SelectItem value="data">Data</SelectItem>
              <SelectItem value="finance">Finance</SelectItem>
              <SelectItem value="hr">HR</SelectItem>
              <SelectItem value="operations">Operations</SelectItem>
              <SelectItem value="customer_success">Customer Success</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Experience Level */}
        <div className="space-y-2">
          <Label htmlFor="experience" className="text-sm font-medium text-gray-700">
            Experience Level
          </Label>
          <Select value={experience} onValueChange={onExperienceChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="entry">Entry Level</SelectItem>
              <SelectItem value="mid">Mid Level</SelectItem>
              <SelectItem value="senior">Senior Level</SelectItem>
              <SelectItem value="lead">Lead</SelectItem>
              <SelectItem value="executive">Executive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Salary Range */}
        <div className="space-y-2">
          <Label htmlFor="salary" className="text-sm font-medium text-gray-700">
            Salary Range
          </Label>
          <Select value={salaryRange} onValueChange={onSalaryRangeChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Ranges</SelectItem>
              <SelectItem value="0-50000">Under ₹50K</SelectItem>
              <SelectItem value="50000-75000">₹50K - ₹75K</SelectItem>
              <SelectItem value="75000-100000">₹75K - ₹100K</SelectItem>
              <SelectItem value="100000-150000">₹100K - ₹150K</SelectItem>
              <SelectItem value="150000-200000">₹150K - ₹200K</SelectItem>
              <SelectItem value="200000-999999">₹200K+</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
