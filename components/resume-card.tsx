"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"

interface ResumeCardProps {
  resume: {
    id: string
    title: string
    content: string
    created_at: string
  }
  onDelete: () => void
}

export default function ResumeCard({ resume, onDelete }: ResumeCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this resume?")) return

    try {
      const supabase = createClient()
      const { error } = await supabase.from("resumes").delete().eq("id", resume.id)

      if (error) throw error
      onDelete()
    } catch (error) {
      console.error("Error deleting resume:", error)
      alert("Failed to delete resume")
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(resume.content)
    alert("Resume copied to clipboard!")
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/[0.07] transition-all">
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold">{resume.title}</h3>
          <p className="text-white/50 text-xs">{new Date(resume.created_at).toLocaleDateString()}</p>
        </div>

        {!isExpanded && <p className="text-white/70 text-sm line-clamp-2">{resume.content}</p>}

        {isExpanded && (
          <div className="bg-black/50 rounded p-3 max-h-48 overflow-y-auto">
            <p className="text-white/70 text-sm whitespace-pre-wrap">{resume.content}</p>
          </div>
        )}

        <div className="flex gap-2 pt-2 flex-wrap">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex-1 min-w-24 px-3 py-2 bg-white/10 text-white rounded text-sm hover:bg-white/20 transition-all"
          >
            {isExpanded ? "Collapse" : "Expand"}
          </button>
          <button
            onClick={handleCopy}
            className="flex-1 min-w-24 px-3 py-2 bg-blue-500/10 text-blue-400 rounded text-sm hover:bg-blue-500/20 transition-all"
          >
            Copy
          </button>
          <button
            onClick={handleDelete}
            className="flex-1 min-w-24 px-3 py-2 bg-red-500/10 text-red-400 rounded text-sm hover:bg-red-500/20 transition-all"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
