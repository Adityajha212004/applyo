"use client"

import { useState } from "react"
import ResumeGenerator from "./resume-generator"
import CoverLetterGenerator from "./cover-letter-generator"

export default function GeneratorSection() {
  const [activeGenerator, setActiveGenerator] = useState<"resume" | "cover">("resume")

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">AI Document Generator</h2>
        <p className="text-white/60 mt-1">Generate tailored resumes and cover letters powered by AI</p>
      </div>

      <div className="flex gap-4 border-b border-white/10">
        <button
          onClick={() => setActiveGenerator("resume")}
          className={`py-3 px-4 border-b-2 transition-all ${
            activeGenerator === "resume"
              ? "border-blue-500 text-white"
              : "border-transparent text-white/60 hover:text-white"
          }`}
        >
          Generate Resume
        </button>
        <button
          onClick={() => setActiveGenerator("cover")}
          className={`py-3 px-4 border-b-2 transition-all ${
            activeGenerator === "cover"
              ? "border-blue-500 text-white"
              : "border-transparent text-white/60 hover:text-white"
          }`}
        >
          Generate Cover Letter
        </button>
      </div>

      {activeGenerator === "resume" ? <ResumeGenerator /> : <CoverLetterGenerator />}
    </div>
  )
}
