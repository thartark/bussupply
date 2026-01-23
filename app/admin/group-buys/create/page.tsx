import { CreateGroupBuyForm } from "@/components/create-group-buy-form"
import { sql } from "@/lib/db"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function CreateGroupBuyPage() {
  // Fetch all active SKUs for selection
  const skus = await sql`
    SELECT 
      s.*,
      c.name as category_name
    FROM skus s
    LEFT JOIN categories c ON s.category_id = c.id
    WHERE s.is_active = true
    ORDER BY s.product_name
  `

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Create Group Buy Campaign</h1>
          <p className="text-slate-600">Set up a new bulk purchase opportunity for your customers</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Details</CardTitle>
              <CardDescription>Fill in the details to launch a new group buying campaign</CardDescription>
            </CardHeader>
            <CreateGroupBuyForm skus={skus} />
          </Card>
        </div>
      </div>
    </div>
  )
}
