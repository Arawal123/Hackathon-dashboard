"use client"

import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { CounsellingHeader } from "@/components/counselling-header"
import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { AlertManagement } from "@/components/alert-management"
import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { CounsellingScheduler } from "@/components/counselling-scheduler"
import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { InterventionTracker } from "@/components/intervention-tracker"
import { useAssetPrefix } from '@/lib/use-asset-prefix'
import { CommunicationCenter } from "@/components/communication-center"

\1
  const prefix = useAssetPrefix();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      \1 style={{ backgroundImage: `url(${prefix}/grid.jpg)` }} />

      <div className="relative z-10">
        <CounsellingHeader />

        <main className="container mx-auto px-6 py-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AlertManagement />
            <CounsellingScheduler />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <InterventionTracker />
            </div>
            <div>
              <CommunicationCenter />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
