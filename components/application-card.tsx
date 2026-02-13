"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"

interface ApplicationCardProps {
  application: {
    id: string
    job_title: string
    company_name: string
    job_url: string
    status: string
    applied_date: string
  }
  onUpdate: () => void
}

const statusColors: Record<string, string> = {
  applied: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  interviewed: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  rejected: "bg-red-500/20 text-red-400 border-red-500/30",
  accepted: "bg-green-500/20 text-green-400 border-green-500/30",
}

export default function ApplicationCard({ application, onUpdate }: ApplicationCardProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [newStatus, setNewStatus] = useState(application.status)

  const handleStatusUpdate = async () => {
    try {
      const supabase = createClient()
      const { error } = await supabase.from("job_applications").update({ status: newStatus }).eq("id", application.id)

      if (error) throw error
      onUpdate()
      setIsOpen(false)
    } catch (error) {
      console.error("Error updating status:", error)
    }
  }

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this application?")) return

    try {
      const supabase = createClient()
      const { error } = await supabase.from("job_applications").delete().eq("id", application.id)

      if (error) throw error
      onUpdate()
    } catch (error) {
      console.error("Error deleting application:", error)
    }
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/[0.07] transition-all">
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold">{application.job_title}</h3>
          <p className="text-white/60 text-sm">{application.company_name}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className={`px-3 py-1 rounded-full text-sm border ${statusColors[application.status]}`}>
            {application.status}
          </div>
          <p className="text-white/50 text-xs">{new Date(application.applied_date).toLocaleDateString()}</p>
        </div>

        {application.job_url && (
          <a
            href={application.job_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 text-sm break-all"
          >
            View Job
          </a>
        )}

        <div className="flex gap-2 pt-2">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex-1 px-3 py-2 bg-white/10 text-white rounded text-sm hover:bg-white/20 transition-all"
          >
            Change Status
          </button>
          <button
            onClick={handleDelete}
            className="flex-1 px-3 py-2 bg-red-500/10 text-red-400 rounded text-sm hover:bg-red-500/20 transition-all"
          >
            Delete
          </button>
        </div>

        {isOpen && (
          <div className="bg-black/50 rounded p-3 space-y-2 mt-2">
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="w-full bg-white/10 border border-white/20 text-white rounded px-3 py-2 text-sm"
            >
              <option value="applied">Applied</option>
              <option value="interviewed">Interviewed</option>
              <option value="rejected">Rejected</option>
              <option value="accepted">Accepted</option>
            </select>
            <button
              onClick={handleStatusUpdate}
              className="w-full px-3 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-all"
            >
              Update
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
