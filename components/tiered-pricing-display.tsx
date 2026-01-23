"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface PriceTier {
  id: number
  min_quantity: number
  price_per_unit: string
  discount_percentage: string
  tier_name?: string
  is_unlocked: boolean
}

interface TieredPricingDisplayProps {
  tiers: PriceTier[]
  currentQuantity: number
  currentParticipants: number
}

export function TieredPricingDisplay({ tiers, currentQuantity, currentParticipants }: TieredPricingDisplayProps) {
  const sortedTiers = [...tiers].sort((a, b) => a.min_quantity - b.min_quantity)

  const currentTier = sortedTiers.reduce((prev, curr) => {
    return currentQuantity >= curr.min_quantity ? curr : prev
  }, sortedTiers[0])

  const nextTier = sortedTiers.find((tier) => tier.min_quantity > currentQuantity)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tiered Pricing</CardTitle>
        <CardDescription>More participants = Better prices for everyone</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current status */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-emerald-900">Current Price</span>
            <Badge className="bg-emerald-600">${Number.parseFloat(currentTier.price_per_unit).toFixed(2)}/unit</Badge>
          </div>
          <p className="text-xs text-emerald-700">
            {currentParticipants} businesses committed • {currentQuantity} total units
          </p>
        </div>

        {/* Next tier progress */}
        {nextTier && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">Next Price Drop</span>
              <span className="text-sm font-bold text-orange-600">
                ${Number.parseFloat(nextTier.price_per_unit).toFixed(2)}/unit
              </span>
            </div>
            <Progress value={(currentQuantity / nextTier.min_quantity) * 100} className="h-3 mb-2" />
            <p className="text-xs text-slate-600">
              {nextTier.min_quantity - currentQuantity} more units needed to unlock {nextTier.discount_percentage}%
              discount
            </p>
          </div>
        )}

        {/* All tiers */}
        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-900">All Price Tiers</p>
          {sortedTiers.map((tier, index) => {
            const isUnlocked = currentQuantity >= tier.min_quantity
            const isCurrent = tier.id === currentTier.id

            return (
              <div
                key={tier.id}
                className={`p-3 rounded-lg border-2 transition-all ${
                  isCurrent
                    ? "border-emerald-500 bg-emerald-50"
                    : isUnlocked
                      ? "border-slate-300 bg-slate-50"
                      : "border-slate-200 bg-white opacity-60"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    {isUnlocked ? (
                      <svg className="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                    <span className="text-sm font-medium text-slate-900">{tier.tier_name || `Tier ${index + 1}`}</span>
                  </div>
                  <Badge variant={isCurrent ? "default" : "outline"}>
                    ${Number.parseFloat(tier.price_per_unit).toFixed(2)}
                  </Badge>
                </div>
                <div className="text-xs text-slate-600 ml-7">
                  {tier.min_quantity}+ units • Save {tier.discount_percentage}%
                </div>
              </div>
            )
          })}
        </div>

        {/* Trust message */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-xs text-blue-900 font-medium mb-1">💡 How it works</p>
          <p className="text-xs text-blue-700 leading-relaxed">
            As more businesses commit, everyone gets the lower price. You only pay the final price when the campaign
            closes.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
