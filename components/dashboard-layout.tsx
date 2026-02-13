"use client"

import type React from "react"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"

interface DashboardLayoutProps {
  children: React.ReactNode
  activeTab: "applications" | "generator"
  setActiveTab: (tab: "applications" | "generator") => void
}

export default function DashboardLayout({ children, activeTab, setActiveTab }: DashboardLayoutProps) {
  const { user, logout } = useAuth()
  const router = useRouter()

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-white/10 p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Applyo Dashboard</h1>
            <p className="text-white/60 mt-1">Welcome, {user?.name || user?.email}</p>
          </div>
          <button
            onClick={logout}
            className="px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="border-b border-white/10 px-6">
        <div className="max-w-7xl mx-auto flex gap-8">
          <button
            onClick={() => setActiveTab("applications")}
            className={`py-4 px-2 border-b-2 transition-all ${
              activeTab === "applications"
                ? "border-white text-white"
                : "border-transparent text-white/60 hover:text-white"
            }`}
          >
            My Applications
          </button>
          <button
            onClick={() => setActiveTab("generator")}
            className={`py-4 px-2 border-b-2 transition-all ${
              activeTab === "generator"
                ? "border-white text-white"
                : "border-transparent text-white/60 hover:text-white"
            }`}
          >
            Generate Documents
          </button>
        </div>
      </div>

      {/* Content */}
      <main className="p-6">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  )
}
