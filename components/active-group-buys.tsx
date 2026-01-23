import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface GroupBuy {
  id: number
  title: string
  description?: string
  product_name: string
  sku_code: string
  image_url?: string
  base_price: string
  discounted_price: string
  discount_percentage?: string
  current_participants: number
  max_participants?: number
  end_date: Date
  is_participating: boolean
}

interface ActiveGroupBuysProps {
  groupBuys: GroupBuy[]
  businessId: string
}

export function ActiveGroupBuys({ groupBuys, businessId }: ActiveGroupBuysProps) {
  if (groupBuys.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Active Group Buys</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-slate-600">No active group buys at the moment</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Active Group Buys</CardTitle>
          <Link href={`/group-buys?businessId=${businessId}`}>
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groupBuys.map((gb) => {
            const basePrice = Number.parseFloat(gb.base_price)
            const discountedPrice = Number.parseFloat(gb.discounted_price)
            const savings = basePrice - discountedPrice
            const daysLeft = Math.ceil((new Date(gb.end_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

            return (
              <div key={gb.id} className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative aspect-video bg-slate-100">
                  <Image
                    src={gb.image_url || "/placeholder.svg?height=200&width=300"}
                    alt={gb.product_name}
                    fill
                    className="object-cover"
                  />
                  {gb.discount_percentage && (
                    <Badge className="absolute top-3 right-3 bg-emerald-500">
                      {Number.parseFloat(gb.discount_percentage).toFixed(0)}% OFF
                    </Badge>
                  )}
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-slate-900 mb-1 line-clamp-1">{gb.title}</h3>
                  <p className="text-sm text-slate-600 mb-3 line-clamp-2">{gb.product_name}</p>

                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-xl font-bold text-emerald-600">${discountedPrice.toFixed(2)}</span>
                    <span className="text-sm text-slate-500 line-through">${basePrice.toFixed(2)}</span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-600 mb-3">
                    <div className="flex items-center justify-between">
                      <span>Participants</span>
                      <span className="font-medium">
                        {gb.current_participants}
                        {gb.max_participants && ` / ${gb.max_participants}`}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Ends in</span>
                      <span className="font-medium">
                        {daysLeft} {daysLeft === 1 ? "day" : "days"}
                      </span>
                    </div>
                  </div>

                  {gb.is_participating ? (
                    <Badge variant="outline" className="w-full justify-center py-2">
                      Already Joined
                    </Badge>
                  ) : (
                    <Link href={`/group-buys/${gb.id}?businessId=${businessId}`}>
                      <Button className="w-full">Join Group Buy</Button>
                    </Link>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
