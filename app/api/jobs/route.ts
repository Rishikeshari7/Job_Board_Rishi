import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { JobType, JobCategory, ExperienceLevel } from "@prisma/client"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search")
    const location = searchParams.get("location")
    const type = searchParams.get("type")
    const category = searchParams.get("category")
    const experience = searchParams.get("experience")
    const salaryRange = searchParams.get("salaryRange")
    const sortBy = searchParams.get("sortBy") || "newest"

    const where: any = {
      isActive: true,
    }

    // Search in title, company, and description
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { company: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ]
    }

    if (location) {
      where.location = {
        contains: location,
        mode: "insensitive",
      }
    }

    if (type && type !== "all") {
      where.type = type.toUpperCase() as JobType
    }

    if (category && category !== "all") {
      where.category = category.toUpperCase() as JobCategory
    }

    if (experience && experience !== "all") {
      where.experience = experience.toUpperCase() as ExperienceLevel
    }

    // Salary range filtering
    if (salaryRange && salaryRange !== "all") {
      const [min, max] = salaryRange.split("-").map(Number)
      if (max === 999999) {
        where.OR = [{ salaryMin: { gte: min } }, { salaryMax: { gte: min } }]
      } else {
        where.AND = [
          {
            OR: [
              { salaryMin: { gte: min, lte: max } },
              { salaryMax: { gte: min, lte: max } },
              {
                AND: [{ salaryMin: { lte: min } }, { salaryMax: { gte: max } }],
              },
            ],
          },
        ]
      }
    }

    // Sorting
    let orderBy: any = { postedAt: "desc" } // default

    switch (sortBy) {
      case "oldest":
        orderBy = { postedAt: "asc" }
        break
      case "company":
        orderBy = { company: "asc" }
        break
      case "title":
        orderBy = { title: "asc" }
        break
      case "views":
        orderBy = { views: "desc" }
        break
      default:
        orderBy = { postedAt: "desc" }
    }

    const jobs = await prisma.job.findMany({
      where,
      orderBy,
    })

    return NextResponse.json(jobs)
  } catch (error) {
    console.error("Error fetching jobs:", error)
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      title,
      company,
      location,
      type,
      category,
      description,
      requirements,
      benefits,
      salaryMin,
      salaryMax,
      experience,
      companySize,
      applicationUrl,
    } = body

    // Validation
    if (!title || !company || !location || !type || !category || !description || !experience) {
      return NextResponse.json({ error: "Required fields are missing" }, { status: 400 })
    }

    if (!Object.values(JobType).includes(type.toUpperCase())) {
      return NextResponse.json({ error: "Invalid job type" }, { status: 400 })
    }

    if (!Object.values(JobCategory).includes(category.toUpperCase())) {
      return NextResponse.json({ error: "Invalid job category" }, { status: 400 })
    }

    if (!Object.values(ExperienceLevel).includes(experience.toUpperCase())) {
      return NextResponse.json({ error: "Invalid experience level" }, { status: 400 })
    }

    const job = await prisma.job.create({
      data: {
        title,
        company,
        location,
        type: type.toUpperCase() as JobType,
        category: category.toUpperCase() as JobCategory,
        description,
        requirements,
        benefits,
        salaryMin: salaryMin ? Number.parseInt(salaryMin) : null,
        salaryMax: salaryMax ? Number.parseInt(salaryMax) : null,
        experience: experience.toUpperCase() as ExperienceLevel,
        companySize,
        applicationUrl,
      },
    })

    return NextResponse.json(job, { status: 201 })
  } catch (error) {
    console.error("Error creating job:", error)
    return NextResponse.json({ error: "Failed to create job" }, { status: 500 })
  }
}
