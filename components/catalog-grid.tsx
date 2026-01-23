"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface SKU {
  id: number
  sku_code: string
  product_name: string
  description?: string
  category_name?: string
  unit_type: string
  units_per_package: number
  supplier_name?: string
  our_price: string
  msrp?: string
  image_url?: string
}

interface CatalogGridProps {
  skus: SKU[]
}

export function CatalogGrid({ skus }: CatalogGridProps) {
  if (skus.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600 text-lg">No products found in this category</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {skus.map((sku) => {
        const ourPrice = Number.parseFloat(sku.our_price)
        const msrp = sku.msrp ? Number.parseFloat(sku.msrp) : null
        const savings = msrp ? msrp - ourPrice : 0
        const savingsPercent = msrp ? Math.round((savings / msrp) * 100) : 0

        const imageQuery = `${sku.product_name.toLowerCase()} product photo professional`
        const imageUrl =
          sku.image_url || `/placeholder.svg?height=300&width=300&query=${encodeURIComponent(imageQuery)}`

        return (
          <Card key={sku.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="relative aspect-square bg-slate-100">
                <Image
                  src={imageUrl || "/placeholder.svg"}
                  alt={sku.product_name}
                  fill
                  className="object-cover rounded-t-lg"
                />
                {savingsPercent > 0 && (
                  <Badge className="absolute top-3 right-3 bg-emerald-500">Save {savingsPercent}%</Badge>
                )}
              </div>

              <div className="p-4 space-y-3">
                {sku.category_name && (
                  <Badge variant="outline" className="text-xs">
                    {sku.category_name}
                  </Badge>
                )}

                <div>
                  <h3 className="font-semibold text-slate-900 text-lg leading-tight mb-1">{sku.product_name}</h3>
                  <p className="text-sm text-slate-600 line-clamp-2">{sku.description}</p>
                </div>

                <div className="text-xs text-slate-500">
                  <p>SKU: {sku.sku_code}</p>
                  <p>
                    {sku.units_per_package} {sku.unit_type}
                  </p>
                  {sku.supplier_name && <p>Supplier: {sku.supplier_name}</p>}
                </div>

                <div className="pt-2 border-t">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-emerald-600">${ourPrice.toFixed(2)}</span>
                    {msrp && <span className="text-sm text-slate-500 line-through">${msrp.toFixed(2)}</span>}
                  </div>
                  {savings > 0 && (
                    <p className="text-sm text-emerald-600 font-medium mt-1">You save ${savings.toFixed(2)}</p>
                  )}
                  <p className="text-xs text-slate-500 mt-1">per {sku.unit_type}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
