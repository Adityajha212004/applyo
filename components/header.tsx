"use client"

import { useAuth } from "@/lib/auth-context"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function Header() {
  const { user } = useAuth()
  const router = useRouter()

  return (
    <header className="relative z-20 flex items-center justify-between p-6">
      <div className="flex items-center">
        <Link href="/" className="font-bold text-2xl text-white">
          Applyo
        </Link>
      </div>

      <nav className="flex items-center space-x-2">
        <a
          href="#features"
          className="text-white/80 hover:text-white text-xs font-light px-3 py-2 rounded-full hover:bg-white/10 transition-all duration-200"
        >
          Features
        </a>
        {user && (
          <a
            href="/dashboard"
            className="text-white/80 hover:text-white text-xs font-light px-3 py-2 rounded-full hover:bg-white/10 transition-all duration-200"
          >
            Dashboard
          </a>
        )}
      </nav>

      <div className="flex items-center group">
        {user ? (
          <button
            onClick={() => router.push("/api/auth/logout")}
            className="px-6 py-2 rounded-full bg-white text-black font-normal text-xs transition-all duration-300 hover:bg-white/90 cursor-pointer h-8 flex items-center z-10"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => router.push("/api/auth/login")}
            className="px-6 py-2 rounded-full bg-white text-black font-normal text-xs transition-all duration-300 hover:bg-white/90 cursor-pointer h-8 flex items-center z-10"
          >
            Login
          </button>
        )}
      </div>
    </header>
  )
}
