import { GroupBuyGrid } from "@/components/group-buy-grid"
import { sql } from "@/lib/db"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function GroupBuysPage({ searchParams }: { searchParams: { businessId?: string } }) {
  const businessId = searchParams.businessId

  if (!businessId) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Business ID Required</CardTitle>
            <CardDescription>Please provide a business ID to view group buys</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  // Fetch all active group buys
  const groupBuys = await sql`
    SELECT 
      gb.*,
      s.product_name,
      s.description as product_description,
      s.image_url,
      s.sku_code,
      s.unit_type,
      s.units_per_package,
      c.name as category_name,
      CASE 
        WHEN gbp.id IS NOT NULL THEN true 
        ELSE false 
      END as is_participating,
      gbp.quantity as participant_quantity
    FROM group_buys gb
    JOIN skus s ON gb.sku_id = s.id
    LEFT JOIN categories c ON s.category_id = c.id
    LEFT JOIN group_buy_participants gbp ON gb.id = gbp.group_buy_id AND gbp.business_id = ${businessId}
    WHERE gb.status = 'active' AND gb.end_date > NOW()
    ORDER BY gb.end_date ASC
  `

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Group Buying</h1>
          <p className="text-slate-600">Join with other businesses to unlock bulk purchase discounts</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200 rounded-lg p-6 mb-8">
          <div className="flex items-start gap-4">
            <div className="bg-emerald-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">How Group Buying Works</h3>
              <p className="text-slate-700 mb-2">
                Join other local businesses to purchase supplies in bulk and save even more on already discounted
                prices.
              </p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Browse active campaigns and join those that interest you</li>
                <li>• More participants = better prices for everyone</li>
                <li>• Campaigns close on the end date and orders are fulfilled together</li>
                <li>• No payment required until the campaign closes successfully</li>
              </ul>
            </div>
          </div>
        </div>

        {groupBuys.length > 0 ? (
          <GroupBuyGrid groupBuys={groupBuys} businessId={businessId} />
        ) : (
          <Card>
            <CardHeader className="text-center py-12">
              <CardTitle>No Active Group Buys</CardTitle>
              <CardDescription>Check back soon for new bulk buying opportunities</CardDescription>
            </CardHeader>
          </Card>
        )}
      </div>
    </div>
  )
}
