"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import DashboardLayout from "@/components/dashboard-layout"
import CoverLetterCard from "@/components/cover-letter-card"

interface CoverLetter {
  id: string
  title: string
  content: string
  company_name: string
  created_at: string
}

export default function CoverLettersPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [letters, setLetters] = useState<CoverLetter[]>([])
  const [lettersLoading, setLettersLoading] = useState(true)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/api/auth/login")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    if (user) {
      loadLetters()
    }
  }, [user])

  const loadLetters = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("cover_letters").select("*").order("created_at", { ascending: false })

      if (error) throw error
      setLetters(data || [])
    } catch (error) {
      console.error("Error loading cover letters:", error)
    } finally {
      setLettersLoading(false)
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
          <h2 className="text-3xl font-bold">Saved Cover Letters</h2>
          <p className="text-white/60 mt-1">
            {letters.length} cover letter{letters.length !== 1 ? "s" : ""} saved
          </p>
        </div>

        {lettersLoading ? (
          <div className="text-center py-12 text-white/60">Loading...</div>
        ) : letters.length === 0 ? (
          <div className="text-center py-12 text-white/60">No cover letters yet. Generate one from the dashboard!</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {letters.map((letter) => (
              <CoverLetterCard key={letter.id} letter={letter} onDelete={loadLetters} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
