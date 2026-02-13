"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import DashboardLayout from "@/components/dashboard-layout"
import ResumeCard from "@/components/resume-card"

interface Resume {
  id: string
  title: string
  content: string
  created_at: string
}

export default function ResumesPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [resumes, setResumes] = useState<Resume[]>([])
  const [resumesLoading, setResumesLoading] = useState(true)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/api/auth/login")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    if (user) {
      loadResumes()
    }
  }, [user])

  const loadResumes = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("resumes").select("*").order("created_at", { ascending: false })

      if (error) throw error
      setResumes(data || [])
    } catch (error) {
      console.error("Error loading resumes:", error)
    } finally {
      setResumesLoading(false)
    }
  }

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <DashboardLayout activeTab="applications" setActiveTab={() => {}}>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold">Saved Resumes</h2>
          <p className="text-white/60 mt-1">
            {resumes.length} resume{resumes.length !== 1 ? "s" : ""} saved
          </p>
        </div>

        {resumesLoading ? (
          <div className="text-center py-12 text-white/60">Loading...</div>
        ) : resumes.length === 0 ? (
          <div className="text-center py-12 text-white/60">No resumes yet. Generate one from the dashboard!</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} onDelete={loadResumes} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
