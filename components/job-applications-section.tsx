"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import ApplicationCard from "./application-card"
import NewApplicationModal from "./new-application-modal"

interface JobApplication {
  id: string
  job_title: string
  company_name: string
  job_url: string
  status: string
  applied_date: string
  resume_id: string | null
  cover_letter_id: string | null
}

export default function JobApplicationsSection() {
  const [applications, setApplications] = useState<JobApplication[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    loadApplications()
  }, [])

  const loadApplications = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("job_applications")
        .select("*")
        .order("applied_date", { ascending: false })

      if (error) throw error
      setApplications(data || [])
    } catch (error) {
      console.error("Error loading applications:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Job Applications</h2>
          <p className="text-white/60 mt-1">Track all your job applications in one place</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
        >
          New Application
        </button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-white/60">Loading...</div>
      ) : applications.length === 0 ? (
        <div className="text-center py-12 text-white/60">No applications yet. Start by creating your first one!</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {applications.map((app) => (
            <ApplicationCard key={app.id} application={app} onUpdate={loadApplications} />
          ))}
        </div>
      )}

      {showModal && (
        <NewApplicationModal
          onClose={() => {
            setShowModal(false)
            loadApplications()
          }}
        />
      )}
    </div>
  )
}
