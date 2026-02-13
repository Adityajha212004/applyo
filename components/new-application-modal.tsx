"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"

interface NewApplicationModalProps {
  onClose: () => void
}

export default function NewApplicationModal({ onClose }: NewApplicationModalProps) {
  const [formData, setFormData] = useState({
    job_title: "",
    company_name: "",
    job_url: "",
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const supabase = createClient()
      const { error } = await supabase.from("job_applications").insert([
        {
          job_title: formData.job_title,
          company_name: formData.company_name,
          job_url: formData.job_url,
          status: "applied",
        },
      ])

      if (error) throw error
      onClose()
    } catch (error) {
      console.error("Error creating application:", error)
      alert("Failed to create application")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white/10 border border-white/20 rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">New Application</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Job Title</label>
            <input
              type="text"
              required
              value={formData.job_title}
              onChange={(e) => setFormData({ ...formData, job_title: e.target.value })}
              className="w-full bg-white/10 border border-white/20 text-white rounded px-4 py-2"
              placeholder="e.g., Senior React Developer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Company Name</label>
            <input
              type="text"
              required
              value={formData.company_name}
              onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
              className="w-full bg-white/10 border border-white/20 text-white rounded px-4 py-2"
              placeholder="e.g., Vercel"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Job URL (Optional)</label>
            <input
              type="url"
              value={formData.job_url}
              onChange={(e) => setFormData({ ...formData, job_url: e.target.value })}
              className="w-full bg-white/10 border border-white/20 text-white rounded px-4 py-2"
              placeholder="https://..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-white/10 text-white rounded hover:bg-white/20 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 transition-all"
            >
              {isLoading ? "Creating..." : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
