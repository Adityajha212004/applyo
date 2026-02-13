"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { generateCoverLetter } from "@/lib/gemini/client"

export default function CoverLetterGenerator() {
  const [formData, setFormData] = useState({
    title: "",
    companyName: "",
    jobDescription: "",
    userBackground: "",
  })
  const [generatedLetter, setGeneratedLetter] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const letter = await generateCoverLetter(formData.jobDescription, formData.userBackground, formData.companyName)
      setGeneratedLetter(letter)
    } catch (error) {
      console.error("Error generating cover letter:", error)
      alert("Failed to generate cover letter")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    if (!generatedLetter) return
    setIsSaving(true)

    try {
      const supabase = createClient()
      const { error } = await supabase.from("cover_letters").insert([
        {
          title: formData.title || "Untitled Cover Letter",
          content: generatedLetter,
          company_name: formData.companyName,
        },
      ])

      if (error) throw error
      alert("Cover letter saved successfully!")
      setFormData({
        title: "",
        companyName: "",
        jobDescription: "",
        userBackground: "",
      })
      setGeneratedLetter("")
    } catch (error) {
      console.error("Error saving cover letter:", error)
      alert("Failed to save cover letter")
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
            <label className="block text-sm font-medium mb-2">Cover Letter Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-white/10 border border-white/20 text-white rounded px-4 py-2"
              placeholder="e.g., Vercel - Full Stack Engineer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Company Name</label>
            <input
              type="text"
              required
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              className="w-full bg-white/10 border border-white/20 text-white rounded px-4 py-2"
              placeholder="e.g., Vercel"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Job Description</label>
            <textarea
              required
              value={formData.jobDescription}
              onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })}
              rows={5}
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
              rows={5}
              className="w-full bg-white/10 border border-white/20 text-white rounded px-4 py-2"
              placeholder="Share your experience and why you're interested..."
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-all font-medium"
          >
            {isLoading ? "Generating..." : "Generate Cover Letter"}
          </button>
        </form>
      </div>

      {/* Generated Letter Preview */}
      <div className="bg-white/5 border border-white/10 rounded-lg p-6 flex flex-col">
        <h3 className="text-lg font-semibold mb-4">Preview</h3>
        {generatedLetter ? (
          <>
            <div className="flex-1 bg-white/[0.03] rounded p-4 mb-4 overflow-y-auto max-h-96">
              <div className="text-sm text-white/90 whitespace-pre-wrap">{generatedLetter}</div>
            </div>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-all font-medium"
            >
              {isSaving ? "Saving..." : "Save Cover Letter"}
            </button>
          </>
        ) : (
          <div className="flex items-center justify-center h-96 text-white/40">
            Your generated cover letter will appear here
          </div>
        )}
      </div>
    </div>
  )
}
