import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface SavingItem {
  id: number
  product_description: string
  quantity: number
  unit_price: string
  our_product_name: string
  sku_code: string
  our_price: string
  potential_savings: string
  image_url?: string
}

interface TopSavingsProps {
  items: SavingItem[]
}

export function TopSavings({ items }: TopSavingsProps) {
  if (items.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Top Savings Opportunities</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-slate-600">Upload invoices to see savings opportunities</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Savings Opportunities</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {items.slice(0, 5).map((item) => {
            const savings = Number.parseFloat(item.potential_savings)
            const ourPrice = Number.parseFloat(item.our_price)
            const currentPrice = Number.parseFloat(item.unit_price)
            const savingsPercent = ((savings / item.quantity / currentPrice) * 100).toFixed(0)

            return (
              <div key={item.id} className="flex items-start gap-3 p-3 border rounded-lg">
                <div className="relative w-16 h-16 flex-shrink-0 bg-slate-100 rounded-md overflow-hidden">
                  <Image
                    src={item.image_url || "/placeholder.svg?height=64&width=64"}
                    alt={item.our_product_name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-slate-900 text-sm mb-1">{item.our_product_name}</h4>
                  <p className="text-xs text-slate-600 mb-2">SKU: {item.sku_code}</p>
                  <div className="flex items-center gap-4 text-xs">
                    <div>
                      <span className="text-slate-500">Your price: </span>
                      <span className="font-medium">${currentPrice.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Our price: </span>
                      <span className="font-medium text-emerald-600">${ourPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className="bg-emerald-500 mb-1">{savingsPercent}% off</Badge>
                  <p className="text-sm font-bold text-emerald-600">${savings.toFixed(2)}</p>
                  <p className="text-xs text-slate-500">savings</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
