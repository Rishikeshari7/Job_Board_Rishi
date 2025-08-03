"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Briefcase } from "lucide-react"
import Link from "next/link"
import dynamic from "next/dynamic";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import "react-quill/dist/quill.snow.css"; // keep this as-is

export default function AddJobPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    type: "",
    category: "",
    description: "",
    requirements: "",
    benefits: "",
    salaryMin: "",
    salaryMax: "",
    experience: "",
    companySize: "",
    applicationUrl: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.title.trim()) {
      newErrors.title = "Job title is required"
    }

    if (!formData.company.trim()) {
      newErrors.company = "Company name is required"
    }

    if (!formData.location.trim()) {
      newErrors.location = "Location is required"
    }

    if (!formData.type) {
      newErrors.type = "Job type is required"
    }

    if (!formData.category) {
      newErrors.category = "Job category is required"
    }

    if (!formData.experience) {
      newErrors.experience = "Experience level is required"
    }

    // if (!formData.description.trim()) {
    //   newErrors.description = "Job description is required"
    // } else if (formData.description.trim().length < 50) {
    //   newErrors.description = "Job description must be at least 50 characters"
    // }
    const plainText = formData.description.replace(/<[^>]*>/g, '').trim();
    const plainRequirements = formData.requirements.replace(/<[^>]*>/g, '').trim();
    const plainBenefits = formData.benefits.replace(/<[^>]*>/g, '').trim();
    if (!plainText) {
      newErrors.description = "Job description is required";
    } else if (plainText.length < 50) {
      newErrors.description = "Job description must be at least 50 characters";
    }
    if (!plainRequirements) {
      newErrors.requirements = "Requirements field is required";
    }
    if (!plainBenefits) {
      newErrors.benefits = "Benefits & Perks field is required";
    }



    if (formData.salaryMin && formData.salaryMax) {
      const min = Number.parseInt(formData.salaryMin)
      const max = Number.parseInt(formData.salaryMax)
      if (min >= max) {
        newErrors.salaryMax = "Maximum salary must be greater than minimum salary"
      }
    }

    if (formData.applicationUrl && !isValidUrl(formData.applicationUrl)) {
      newErrors.applicationUrl = "Please enter a valid URL"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const isValidUrl = (string: string) => {
    try {
      new URL(string)
      return true
    } catch (_) {
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      const response = await fetch("/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        router.push("/")
      } else {
        const error = await response.json()
        setErrors({ submit: error.error || "Failed to create job" })
      }
    } catch (error) {
      setErrors({ submit: "Network error. Please try again." })
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }
 const quillModules = {
  toolbar: [
    // Text size
    [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
    // Text formatting
    ["bold", "italic", "underline", "strike"],
    [{ 'list': 'ordered' }, { 'list': 'bullet' }],
    [{ 'indent': '-1' }, { 'indent': '+1' }],

    // Text color and background
    [{ color: [] }, { background: [] }],

    // Insert content
    ["link"],

    // Clear formatting
    ["clean"]
  ],
};


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Jobs</span>
            </Link>
            <div className="flex items-center gap-2 ml-6">
              <Briefcase className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">JobBoard</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900">Post a New Job</CardTitle>
            <p className="text-gray-600">Fill out the form below to post your job listing.</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-sm font-medium text-gray-700">
                    Job Title *
                  </Label>
                  <Input
                    id="title"
                    type="text"
                    placeholder="e.g. Senior Frontend Developer"
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    className={errors.title ? "border-red-500" : ""}
                  />
                  {errors.title && <p className="text-sm text-red-600">{errors.title}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company" className="text-sm font-medium text-gray-700">
                    Company *
                  </Label>
                  <Input
                    id="company"
                    type="text"
                    placeholder="e.g. Tech Corp Inc."
                    value={formData.company}
                    onChange={(e) => handleInputChange("company", e.target.value)}
                    className={errors.company ? "border-red-500" : ""}
                  />
                  {errors.company && <p className="text-sm text-red-600">{errors.company}</p>}
                </div>
              </div>

              {/* Location and Company Size */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-sm font-medium text-gray-700">
                    Location *
                  </Label>
                  <Input
                    id="location"
                    type="text"
                    placeholder="e.g. New York, NY or Remote"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    className={errors.location ? "border-red-500" : ""}
                  />
                  {errors.location && <p className="text-sm text-red-600">{errors.location}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="companySize" className="text-sm font-medium text-gray-700">
                    Company Size
                  </Label>
                  <Select
                    value={formData.companySize}
                    onValueChange={(value) => handleInputChange("companySize", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select company size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1-10 employees</SelectItem>
                      <SelectItem value="11-50">11-50 employees</SelectItem>
                      <SelectItem value="51-200">51-200 employees</SelectItem>
                      <SelectItem value="201-500">201-500 employees</SelectItem>
                      <SelectItem value="501-1000">501-1000 employees</SelectItem>
                      <SelectItem value="1000+">1000+ employees</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Job Type, Category, Experience */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="type" className="text-sm font-medium text-gray-700">
                    Job Type *
                  </Label>
                  <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
                    <SelectTrigger className={errors.type ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select job type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="remote">Remote</SelectItem>
                      <SelectItem value="onsite">Onsite</SelectItem>
                      <SelectItem value="hybrid">Hybrid</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.type && <p className="text-sm text-red-600">{errors.type}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category" className="text-sm font-medium text-gray-700">
                    Category *
                  </Label>
                  <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                    <SelectTrigger className={errors.category ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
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
                  {errors.category && <p className="text-sm text-red-600">{errors.category}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-sm font-medium text-gray-700">
                    Experience Level *
                  </Label>
                  <Select value={formData.experience} onValueChange={(value) => handleInputChange("experience", value)}>
                    <SelectTrigger className={errors.experience ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entry">Entry Level</SelectItem>
                      <SelectItem value="mid">Mid Level</SelectItem>
                      <SelectItem value="senior">Senior Level</SelectItem>
                      <SelectItem value="lead">Lead</SelectItem>
                      <SelectItem value="executive">Executive</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.experience && <p className="text-sm text-red-600">{errors.experience}</p>}
                </div>
              </div>

              {/* Salary Range */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="salaryMin" className="text-sm font-medium text-gray-700">
                    Minimum Salary (INR)
                  </Label>
                  <Input
                    id="salaryMin"
                    type="number"
                    placeholder="e.g. 80000"
                    value={formData.salaryMin}
                    onChange={(e) => handleInputChange("salaryMin", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="salaryMax" className="text-sm font-medium text-gray-700">
                    Maximum Salary (INR)
                  </Label>
                  <Input
                    id="salaryMax"
                    type="number"
                    placeholder="e.g. 120000"
                    value={formData.salaryMax}
                    onChange={(e) => handleInputChange("salaryMax", e.target.value)}
                    className={errors.salaryMax ? "border-red-500" : ""}
                  />
                  {errors.salaryMax && <p className="text-sm text-red-600">{errors.salaryMax}</p>}
                </div>
              </div>

              {/* Application URL */}
              <div className="space-y-2">
                <Label htmlFor="applicationUrl" className="text-sm font-medium text-gray-700">
                  Application URL
                </Label>
                <Input
                  id="applicationUrl"
                  type="url"
                  placeholder="https://company.com/careers/apply"
                  value={formData.applicationUrl}
                  onChange={(e) => handleInputChange("applicationUrl", e.target.value)}
                  className={errors.applicationUrl ? "border-red-500" : ""}
                />
                {errors.applicationUrl && <p className="text-sm text-red-600">{errors.applicationUrl}</p>}
                <p className="text-sm text-gray-500">Where candidates can apply for this position</p>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-medium text-gray-700">
                  Job Description *
                </Label>
                <ReactQuill
                  id="description"
                  theme="snow"
                  modules={quillModules}
                  value={formData.description}
                  onChange={(value) => handleInputChange("description", value)}
                  className={`min-h-32 ${errors.description ? "border-red-500" : ""}`}
                />
                <p className="text-sm text-gray-500">{formData.description.length}/50 characters minimum</p>
                {errors.description && <p className="text-sm text-red-600">{errors.description}</p>}
              </div>

              {/* Requirements */}
              <div className="space-y-2">
                <Label htmlFor="requirements" className="text-sm font-medium text-gray-700">
                  Requirements
                </Label>
                <ReactQuill
                  id="requirements"
                  modules={quillModules}
                  theme="snow"
                  value={formData.requirements}
                  onChange={(value) => handleInputChange("requirements", value)}
                  className={`min-h-32 ${errors.requirements ? "border-red-500" : ""}`}
                />
                {errors.requirements && <p className="text-sm text-red-600">{errors.requirements}</p>}

              </div>

              {/* Benefits */}
              <div className="space-y-2">
                <Label htmlFor="benefits" className="text-sm font-medium text-gray-700">
                  Benefits & Perks
                </Label>
                <ReactQuill
                  id="benefits"
                  theme="snow"
                  modules={quillModules}
                  value={formData.benefits}
                  onChange={(value) => handleInputChange("benefits", value)}
                  className={`min-h-32 ${errors.benefits ? "border-red-500" : ""}`}
                />
                {errors.benefits && <p className="text-sm text-red-600">{errors.benefits}</p>}

              </div>

              {/* Submit Error */}
              {errors.submit && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-600">{errors.submit}</p>
                </div>
              )}

              {/* Submit Button */}
              <div className="flex gap-4">
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading ? "Posting Job..." : "Post Job"}
                </Button>
                <Link href="/">
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
