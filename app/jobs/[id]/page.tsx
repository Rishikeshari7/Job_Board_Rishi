import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { JobDetailsView } from "@/components/job-details-view"
import type { Metadata } from "next"

interface JobPageProps {
  params: Promise<{ id: string }>
}

async function getJob(id: string) {
  try {
    const job = await prisma.job.findUnique({
      where: { id },
    })

    if (job) {
      // Increment view count
      await prisma.job.update({
        where: { id },
        data: { views: { increment: 1 } },
      })
    }

    return job
  } catch (error) {
    return null
  }
}

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const { id } = await params
  const job = await getJob(id)

  if (!job) {
    return {
      title: "Job Not Found",
    }
  }

  return {
    title: `${job.title} at ${job.company} | JobBoard`,
    description: job.description.slice(0, 160),
  }
}

export default async function JobPage({ params }: JobPageProps) {
  const { id } = await params
  const job = await getJob(id)

  if (!job) {
    notFound()
  }

  return <JobDetailsView job={job} />
}
