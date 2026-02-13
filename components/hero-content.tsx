"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"

export default function HeroContent() {
  const { user, isLoading, loginWithAuth0 } = useAuth()
  const router = useRouter()

  return (
    <main className="absolute bottom-8 left-8 z-20 max-w-lg">
      <div className="text-left">
        <div
          className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 backdrop-blur-sm mb-4 relative"
          style={{
            filter: "url(#glass-effect)",
          }}
        >
          <div className="absolute top-0 left-1 right-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full" />
          <span className="text-white/90 text-xs font-light relative z-10">✨ AI-Powered Job Applications</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl md:leading-16 tracking-tight font-light text-white mb-4">
          <span className="font-medium italic instrument">Land Your</span> Dream
          <br />
          <span className="font-light tracking-tight text-white">Job with AI</span>
        </h1>

        {/* Description */}
        <p className="text-xs font-light text-white/70 mb-4 leading-relaxed">
          Generate tailored resumes and cover letters powered by AI. Track all your job applications in one beautifully
          organized dashboard.
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-4 flex-wrap">
          {!user && !isLoading ? (
            <>
              <button
                onClick={() => router.push("#features")}
                className="px-8 py-3 rounded-full bg-transparent border border-white/30 text-white font-normal text-xs transition-all duration-200 hover:bg-white/10 hover:border-white/50 cursor-pointer"
              >
                Learn More
              </button>
              <button
                onClick={loginWithAuth0}
                className="px-8 py-3 rounded-full bg-white text-black font-normal text-xs transition-all duration-200 hover:bg-white/90 cursor-pointer flex items-center gap-2"
              >
                Sign in with Auth0
              </button>
            </>
          ) : (
            <button
              onClick={() => router.push("/dashboard")}
              className="px-8 py-3 rounded-full bg-white text-black font-normal text-xs transition-all duration-200 hover:bg-white/90 cursor-pointer"
            >
              Go to Dashboard
            </button>
          )}
        </div>
      </div>
    </main>
  )
}
