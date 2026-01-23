import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface GeographicMatchesProps {
  businessCount: number
  zipCode: string
  radius: number
  nearbyIndustries: { name: string; count: number }[]
}

export function GeographicMatches({ businessCount, zipCode, radius, nearbyIndustries }: GeographicMatchesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Local Buying Power</CardTitle>
        <CardDescription>Businesses near you participating in group buys</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <div>
              <p className="text-2xl font-bold text-blue-900">{businessCount}</p>
              <p className="text-sm text-blue-700">Active businesses near {zipCode}</p>
            </div>
          </div>
          <p className="text-xs text-blue-600">Within {radius} miles • Combining purchasing power</p>
        </div>

        {nearbyIndustries.length > 0 && (
          <div>
            <p className="text-sm font-semibold text-slate-900 mb-3">Nearby Business Types</p>
            <div className="space-y-2">
              {nearbyIndustries.map((industry) => (
                <div key={industry.name} className="flex items-center justify-between">
                  <span className="text-sm text-slate-700">{industry.name}</span>
                  <Badge variant="secondary">{industry.count}</Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
          <p className="text-xs font-medium text-emerald-900 mb-1">💰 Estimated Group Savings</p>
          <p className="text-xs text-emerald-700 leading-relaxed">
            When {businessCount} businesses buy together, average savings increase from 15% to 25-40%
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
