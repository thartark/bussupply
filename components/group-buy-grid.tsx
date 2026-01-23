import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface GroupBuy {
  id: number
  title: string
  description?: string
  product_name: string
  product_description?: string
  sku_code: string
  image_url?: string
  unit_type: string
  units_per_package: number
  category_name?: string
  base_price: string
  discounted_price: string
  discount_percentage?: string
  current_participants: number
  min_participants: number
  max_participants?: number
  end_date: Date
  is_participating: boolean
  participant_quantity?: number
}

interface GroupBuyGridProps {
  groupBuys: GroupBuy[]
  businessId: string
}

export function GroupBuyGrid({ groupBuys, businessId }: GroupBuyGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {groupBuys.map((gb) => {
        const basePrice = Number.parseFloat(gb.base_price)
        const discountedPrice = Number.parseFloat(gb.discounted_price)
        const savings = basePrice - discountedPrice
        const savingsPercent = ((savings / basePrice) * 100).toFixed(0)
        const daysLeft = Math.ceil((new Date(gb.end_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
        const progressPercent = gb.max_participants
          ? (gb.current_participants / gb.max_participants) * 100
          : (gb.current_participants / gb.min_participants) * 100

        return (
          <Card key={gb.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="relative aspect-video bg-slate-100">
                <Image
                  src={gb.image_url || "/placeholder.svg?height=300&width=400"}
                  alt={gb.product_name}
                  fill
                  className="object-cover rounded-t-lg"
                />
                <Badge className="absolute top-3 right-3 bg-emerald-500">{savingsPercent}% OFF</Badge>
                {gb.is_participating && <Badge className="absolute top-3 left-3 bg-blue-500">Joined</Badge>}
              </div>

              <div className="p-4 space-y-3">
                {gb.category_name && (
                  <Badge variant="outline" className="text-xs">
                    {gb.category_name}
                  </Badge>
                )}

                <div>
                  <h3 className="font-semibold text-slate-900 text-lg leading-tight mb-1">{gb.title}</h3>
                  <p className="text-sm text-slate-600">{gb.product_name}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {gb.units_per_package} {gb.unit_type} • SKU: {gb.sku_code}
                  </p>
                </div>

                <div className="pt-2 border-t">
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-2xl font-bold text-emerald-600">${discountedPrice.toFixed(2)}</span>
                    <span className="text-sm text-slate-500 line-through">${basePrice.toFixed(2)}</span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between text-slate-600">
                      <span>Participants</span>
                      <span className="font-medium">
                        {gb.current_participants}
                        {gb.max_participants ? ` / ${gb.max_participants}` : ` (min ${gb.min_participants})`}
                      </span>
                    </div>

                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-emerald-500 h-2 rounded-full transition-all"
                        style={{ width: `${Math.min(progressPercent, 100)}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-slate-600">
                      <span>Ends in</span>
                      <span className="font-medium text-orange-600">
                        {daysLeft} {daysLeft === 1 ? "day" : "days"}
                      </span>
                    </div>
                  </div>
                </div>

                <Link href={`/group-buys/${gb.id}?businessId=${businessId}`} className="block">
                  <Button className="w-full">{gb.is_participating ? "View Details" : "Join Group Buy"}</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
