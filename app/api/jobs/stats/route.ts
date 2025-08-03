import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    // Get total jobs
    const totalJobs = await prisma.job.count({
      where: { isActive: true },
    })

    // Get jobs by type
    const jobsByType = await prisma.job.groupBy({
      by: ["type"],
      where: { isActive: true },
      _count: true,
    })

    // Get jobs by category
    const jobsByCategory = await prisma.job.groupBy({
      by: ["category"],
      where: { isActive: true },
      _count: true,
    })

    // Get top locations
    const topLocations = await prisma.job.groupBy({
      by: ["location"],
      where: { isActive: true },
      _count: true,
      orderBy: {
        _count: {
          location: "desc",
        },
      },
      take: 5,
    })

    const formattedJobsByType = jobsByType.reduce(
      (acc, item) => {
        acc[item.type] = item._count
        return acc
      },
      {} as Record<string, number>,
    )

    const formattedJobsByCategory = jobsByCategory.reduce(
      (acc, item) => {
        acc[item.category] = item._count
        return acc
      },
      {} as Record<string, number>,
    )

    const formattedTopLocations = topLocations.map((item) => ({
      location: item.location,
      count: item._count,
    }))

    return NextResponse.json({
      totalJobs,
      jobsByType: formattedJobsByType,
      jobsByCategory: formattedJobsByCategory,
      topLocations: formattedTopLocations,
    })
  } catch (error) {
    console.error("Error fetching job stats:", error)
    return NextResponse.json({ error: "Failed to fetch job stats" }, { status: 500 })
  }
}
