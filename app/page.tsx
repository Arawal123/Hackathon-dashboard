"use client"

import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { LoginForm } from "@/components/login-form"

\1
  const prefix = useAssetPrefix();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      \1 style={{ backgroundImage: `url(${prefix}/grid.jpg)` }} />
      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl mb-4 shadow-lg shadow-cyan-500/25">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">College Admin Portal</h1>
          <p className="text-slate-400">AI-Powered Student Analytics Dashboard</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
