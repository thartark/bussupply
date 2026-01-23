import { JoinGroupBuyForm } from "@/components/join-group-buy-form"
import { GroupBuyParticipantsList } from "@/components/group-buy-participants-list"
import { sql } from "@/lib/db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function GroupBuyDetailPage({
  params,
  searchParams,
}: {
  params: { id: string }
  searchParams: { businessId?: string }
}) {
  const groupBuyId = params.id
  const businessId = searchParams.businessId

  if (!businessId) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Business ID Required</CardTitle>
            <CardDescription>Please provide a business ID to view this group buy</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  // Fetch group buy details
  const groupBuys = await sql`
    SELECT 
      gb.*,
      s.product_name,
      s.description as product_description,
      s.image_url,
      s.sku_code,
      s.unit_type,
      s.units_per_package,
      s.supplier_name,
      c.name as category_name
    FROM group_buys gb
    JOIN skus s ON gb.sku_id = s.id
    LEFT JOIN categories c ON s.category_id = c.id
    WHERE gb.id = ${groupBuyId}
  `

  if (groupBuys.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Group Buy Not Found</CardTitle>
            <CardDescription>The specified group buy does not exist</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  const groupBuy = groupBuys[0]

  // Check if business is already participating
  const participation = await sql`
    SELECT * FROM group_buy_participants
    WHERE group_buy_id = ${groupBuyId} AND business_id = ${businessId}
  `

  const isParticipating = participation.length > 0

  // Get participants list
  const participants = await sql`
    SELECT 
      gbp.*,
      b.business_name
    FROM group_buy_participants gbp
    JOIN businesses b ON gbp.business_id = b.id
    WHERE gbp.group_buy_id = ${groupBuyId}
    ORDER BY gbp.joined_at DESC
  `

  const basePrice = Number.parseFloat(groupBuy.base_price)
  const discountedPrice = Number.parseFloat(groupBuy.discounted_price)
  const savings = basePrice - discountedPrice
  const savingsPercent = ((savings / basePrice) * 100).toFixed(0)
  const daysLeft = Math.ceil((new Date(groupBuy.end_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <Link href={`/group-buys?businessId=${businessId}`}>
            <Button variant="ghost" size="sm" className="mb-4">
              ← Back to Group Buys
            </Button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-0">
                <div className="relative aspect-video bg-slate-100">
                  <Image
                    src={groupBuy.image_url || "/placeholder.svg?height=400&width=800"}
                    alt={groupBuy.product_name}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                  <Badge className="absolute top-4 right-4 bg-emerald-500 text-lg px-4 py-2">
                    {savingsPercent}% OFF
                  </Badge>
                </div>

                <div className="p-6 space-y-4">
                  {groupBuy.category_name && (
                    <Badge variant="outline" className="text-xs">
                      {groupBuy.category_name}
                    </Badge>
                  )}

                  <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">{groupBuy.title}</h1>
                    <h2 className="text-xl text-slate-700 mb-1">{groupBuy.product_name}</h2>
                    <p className="text-sm text-slate-600">
                      {groupBuy.units_per_package} {groupBuy.unit_type} • SKU: {groupBuy.sku_code}
                    </p>
                    {groupBuy.supplier_name && (
                      <p className="text-sm text-slate-600">Supplier: {groupBuy.supplier_name}</p>
                    )}
                  </div>

                  {groupBuy.product_description && (
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Product Description</h3>
                      <p className="text-slate-700">{groupBuy.product_description}</p>
                    </div>
                  )}

                  {groupBuy.description && (
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Campaign Details</h3>
                      <p className="text-slate-700">{groupBuy.description}</p>
                    </div>
                  )}

                  <div className="bg-slate-50 rounded-lg p-4">
                    <h3 className="font-semibold text-slate-900 mb-3">Campaign Progress</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Current Participants</span>
                        <span className="font-bold text-slate-900">{groupBuy.current_participants}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Minimum Required</span>
                        <span className="font-medium text-slate-900">{groupBuy.min_participants}</span>
                      </div>
                      {groupBuy.max_participants && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-600">Maximum Capacity</span>
                          <span className="font-medium text-slate-900">{groupBuy.max_participants}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Time Remaining</span>
                        <span className="font-medium text-orange-600">
                          {daysLeft} {daysLeft === 1 ? "day" : "days"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Ends On</span>
                        <span className="font-medium text-slate-900">
                          {new Date(groupBuy.end_date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <GroupBuyParticipantsList participants={participants} />
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Pricing</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Regular Price</p>
                    <p className="text-lg text-slate-500 line-through">${basePrice.toFixed(2)}</p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-600 mb-1">Group Buy Price</p>
                    <p className="text-3xl font-bold text-emerald-600">${discountedPrice.toFixed(2)}</p>
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    <p className="text-sm font-semibold text-emerald-900">You Save ${savings.toFixed(2)}</p>
                    <p className="text-xs text-emerald-700">per {groupBuy.unit_type}</p>
                  </div>
                </CardContent>
              </Card>

              {isParticipating ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-emerald-600">You&apos;re In!</CardTitle>
                    <CardDescription>You&apos;ve joined this group buy</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-center">
                      <svg
                        className="w-12 h-12 text-emerald-600 mx-auto mb-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <p className="text-sm text-slate-700">
                        You&apos;ll be notified when the campaign closes and payment is required.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <JoinGroupBuyForm
                  groupBuyId={Number.parseInt(groupBuyId)}
                  businessId={Number.parseInt(businessId)}
                  discountedPrice={discountedPrice}
                  unitType={groupBuy.unit_type}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
