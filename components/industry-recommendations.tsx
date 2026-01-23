"use client"

import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface SKU {
  id: number
  sku_code: string
  product_name: string
  description?: string
  category_name?: string
  unit_type: string
  units_per_package: number
  our_price: string
  msrp?: string
  image_url?: string
}

interface IndustryRecommendationsProps {
  recommendations: SKU[]
  industryName: string
}

export function IndustryRecommendations({ recommendations, industryName }: IndustryRecommendationsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Common Supplies for {industryName}</CardTitle>
        <CardDescription>Popular products businesses like yours frequently purchase</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendations.map((sku) => {
            const ourPrice = Number.parseFloat(sku.our_price)
            const msrp = sku.msrp ? Number.parseFloat(sku.msrp) : null
            const savings = msrp ? msrp - ourPrice : 0
            const savingsPercent = msrp ? Math.round((savings / msrp) * 100) : 0

            const imageQuery = `${sku.product_name.toLowerCase()} product photo`
            const imageUrl =
              sku.image_url || `/placeholder.svg?height=200&width=200&query=${encodeURIComponent(imageQuery)}`

            return (
              <Card key={sku.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-3">
                  <div className="flex gap-3">
                    <div className="relative w-20 h-20 flex-shrink-0 bg-slate-100 rounded">
                      <Image
                        src={imageUrl || "/placeholder.svg"}
                        alt={sku.product_name}
                        fill
                        className="object-cover rounded"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-slate-900 line-clamp-2 mb-1">{sku.product_name}</h4>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-emerald-600">${ourPrice.toFixed(2)}</span>
                        {savingsPercent > 0 && (
                          <Badge variant="secondary" className="text-xs">
                            {savingsPercent}% off
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">per {sku.unit_type}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
