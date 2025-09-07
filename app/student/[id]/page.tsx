"use client"

import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { StudentProfile } from "@/components/student-profile"
import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { RiskFactors } from "@/components/risk-factors"
import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { AlertHistory } from "@/components/alert-history"
import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { InterventionActions } from "@/components/intervention-actions"

interface StudentPageProps {
  params: {
    id: string
  }
}

\1
  const prefix = useAssetPrefix();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      \1 style={{ backgroundImage: `url(${prefix}/grid.jpg)` }} />

      <div className="relative z-10 container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <StudentProfile studentId={params.id} />
            <RiskFactors studentId={params.id} />
          </div>
          <div className="space-y-8">
            <AlertHistory studentId={params.id} />
            <InterventionActions studentId={params.id} />
          </div>
        </div>
      </div>
    </div>
  )
}
