import { AdminStats } from "@/components/admin-stats"
import { RecentBusinesses } from "@/components/recent-businesses"
import { ActiveCampaigns } from "@/components/active-campaigns"
import { sql } from "@/lib/db"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function AdminPage() {
  // Calculate admin statistics
  const stats = await sql`
    SELECT 
      (SELECT COUNT(*) FROM businesses WHERE status = 'active') as active_businesses,
      (SELECT COUNT(*) FROM skus WHERE is_active = true) as active_products,
      (SELECT COUNT(*) FROM group_buys WHERE status = 'active') as active_group_buys,
      (SELECT COALESCE(SUM(ii.potential_savings), 0) 
       FROM invoice_items ii 
       JOIN invoices i ON ii.invoice_id = i.id 
       WHERE i.status = 'processed') as total_potential_savings
  `

  // Get recent businesses
  const recentBusinesses = await sql`
    SELECT * FROM businesses
    ORDER BY created_at DESC
    LIMIT 10
  `

  // Get active group buys with participation
  const activeGroupBuys = await sql`
    SELECT 
      gb.*,
      s.product_name,
      s.sku_code
    FROM group_buys gb
    JOIN skus s ON gb.sku_id = s.id
    WHERE gb.status = 'active'
    ORDER BY gb.end_date ASC
  `

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-1">Admin Dashboard</h1>
              <p className="text-blue-100">Manage your B2B supply platform</p>
            </div>
            <div className="flex gap-3">
              <Link href="/admin/products">
                <Button variant="secondary">Manage Products</Button>
              </Link>
              <Link href="/admin/group-buys/create">
                <Button variant="secondary">Create Group Buy</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <AdminStats stats={stats[0]} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <RecentBusinesses businesses={recentBusinesses} />
          <ActiveCampaigns campaigns={activeGroupBuys} />
        </div>
      </div>
    </div>
  )
}
