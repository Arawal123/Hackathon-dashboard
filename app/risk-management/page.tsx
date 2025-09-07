"use client"

import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { RiskManagementHeader } from "@/components/risk-management-header"
import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { RiskLevelMatrix } from "@/components/risk-level-matrix"
import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { AlertThresholds } from "@/components/alert-thresholds"
import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { RiskTransitions } from "@/components/risk-transitions"
import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { AutomatedActions } from "@/components/automated-actions"

\1
  const prefix = useAssetPrefix();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      \1 style={{ backgroundImage: `url(${prefix}/grid.jpg)` }} />

      <div className="relative z-10">
        <RiskManagementHeader />

        <main className="container mx-auto px-6 py-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <RiskLevelMatrix />
            <AlertThresholds />
          </div>

          <RiskTransitions />
          <AutomatedActions />
        </main>
      </div>
    </div>
  )
}
