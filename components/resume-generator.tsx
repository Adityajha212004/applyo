"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { generateResume } from "@/lib/gemini/client"

export default function ResumeGenerator() {
  const [formData, setFormData] = useState({
    title: "",
    jobDescription: "",
    userBackground: "",
  })
  const [generatedResume, setGeneratedResume] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const resume = await generateResume(formData.jobDescription, formData.userBackground)
      setGeneratedResume(resume)
    } catch (error) {
      console.error("Error generating resume:", error)
      alert("Failed to generate resume")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    if (!generatedResume) return
    setIsSaving(true)

    try {
      const supabase = createClient()
      const { error } = await supabase.from("resumes").insert([
        {
          title: formData.title || "Untitled Resume",
          content: generatedResume,
        },
      ])

      if (error) throw error
      alert("Resume saved successfully!")
      setFormData({ title: "", jobDescription: "", userBackground: "" })
      setGeneratedResume("")
    } catch (error) {
      console.error("Error saving resume:", error)
      alert("Failed to save resume")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Input Form */}
      <div className="bg-white/5 border border-white/10 rounded-lg p-6">
        <form onSubmit={handleGenerate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Resume Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-white/10 border border-white/20 text-white rounded px-4 py-2"
              placeholder="e.g., Senior Dev Resume - Vercel"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Job Description</label>
            <textarea
              required
              value={formData.jobDescription}
              onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })}
              rows={6}
              className="w-full bg-white/10 border border-white/20 text-white rounded px-4 py-2"
              placeholder="Paste the job description here..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Your Background</label>
            <textarea
              required
              value={formData.userBackground}
              onChange={(e) => setFormData({ ...formData, userBackground: e.target.value })}
              rows={6}
              className="w-full bg-white/10 border border-white/20 text-white rounded px-4 py-2"
              placeholder="Share your experience, skills, and achievements..."
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-all font-medium"
          >
            {isLoading ? "Generating..." : "Generate Resume"}
          </button>
        </form>
      </div>

      {/* Generated Resume Preview */}
      <div className="bg-white/5 border border-white/10 rounded-lg p-6 flex flex-col">
        <h3 className="text-lg font-semibold mb-4">Preview</h3>
        {generatedResume ? (
          <>
            <div className="flex-1 bg-white/[0.03] rounded p-4 mb-4 overflow-y-auto max-h-96">
              <div className="text-sm text-white/90 whitespace-pre-wrap">{generatedResume}</div>
            </div>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-all font-medium"
            >
              {isSaving ? "Saving..." : "Save Resume"}
            </button>
          </>
        ) : (
          <div className="flex items-center justify-center h-96 text-white/40">
            Your generated resume will appear here
          </div>
        )}
      </div>
    </div>
  )
}
