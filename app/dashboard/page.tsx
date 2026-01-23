import { DashboardStats } from "@/components/dashboard-stats"
import { RecentInvoices } from "@/components/recent-invoices"
import { TopSavings } from "@/components/top-savings"
import { ActiveGroupBuys } from "@/components/active-group-buys"
import { IndustryRecommendations } from "@/components/industry-recommendations"
import { sql } from "@/lib/db"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function DashboardPage({ searchParams }: { searchParams: { businessId?: string } }) {
  const businessId = searchParams.businessId

  if (!businessId) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Business ID Required</CardTitle>
            <CardDescription>Please provide a business ID to access the dashboard</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  const business = await sql`
    SELECT b.*, i.name as industry_name, i.common_supplies
    FROM businesses b
    LEFT JOIN industries i ON b.industry_id = i.id
    WHERE b.id = ${businessId}
  `

  if (business.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Business Not Found</CardTitle>
            <CardDescription>The specified business does not exist</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  // Calculate statistics
  const stats = await sql`
    SELECT 
      COUNT(DISTINCT i.id) as total_invoices,
      COUNT(ii.id) as total_items,
      COALESCE(SUM(ii.total_price), 0) as total_spend,
      COALESCE(SUM(ii.potential_savings), 0) as total_savings
    FROM invoices i
    LEFT JOIN invoice_items ii ON i.id = ii.invoice_id
    WHERE i.business_id = ${businessId}
  `

  // Get recent invoices
  const recentInvoices = await sql`
    SELECT 
      i.*,
      COUNT(ii.id) as item_count,
      COALESCE(SUM(ii.potential_savings), 0) as potential_savings
    FROM invoices i
    LEFT JOIN invoice_items ii ON i.id = ii.invoice_id
    WHERE i.business_id = ${businessId}
    GROUP BY i.id
    ORDER BY i.uploaded_at DESC
    LIMIT 5
  `

  // Get top savings opportunities
  const topSavings = await sql`
    SELECT 
      ii.*,
      s.product_name as our_product_name,
      s.sku_code,
      s.our_price,
      s.image_url
    FROM invoice_items ii
    JOIN skus s ON ii.matched_sku_id = s.id
    JOIN invoices i ON ii.invoice_id = i.id
    WHERE i.business_id = ${businessId}
      AND ii.potential_savings > 0
    ORDER BY ii.potential_savings DESC
    LIMIT 10
  `

  const activeGroupBuys = await sql`
    SELECT 
      gb.*,
      s.product_name,
      s.image_url,
      s.sku_code,
      CASE 
        WHEN c.id IS NOT NULL THEN true 
        ELSE false 
      END as is_participating
    FROM group_buys gb
    JOIN skus s ON gb.sku_id = s.id
    LEFT JOIN commitments c ON gb.id = c.group_buy_id AND c.business_id = ${businessId} AND c.status = 'pledged'
    WHERE gb.status = 'active' AND gb.end_date > NOW()
    ORDER BY gb.end_date ASC
    LIMIT 6
  `

  const industryRecommendations = business[0].common_supplies
    ? await sql`
        SELECT s.*, c.name as category_name
        FROM skus s
        LEFT JOIN categories c ON s.category_id = c.id
        WHERE s.sku_code = ANY(${business[0].common_supplies})
          AND s.is_active = true
        ORDER BY s.product_name
        LIMIT 6
      `
    : []

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-1">{business[0].business_name}</h1>
              <p className="text-slate-600">
                {business[0].industry_name && `${business[0].industry_name} • `}
                Welcome back! Here&apos;s your savings overview
              </p>
            </div>
            <div className="flex gap-3">
              <Link href={`/invoices?businessId=${businessId}`}>
                <Button variant="outline">Manage Invoices</Button>
              </Link>
              <Link href="/catalog">
                <Button>Browse Catalog</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <DashboardStats stats={stats[0]} />

        {industryRecommendations.length > 0 && (
          <div className="mt-8">
            <IndustryRecommendations
              recommendations={industryRecommendations}
              industryName={business[0].industry_name}
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <RecentInvoices invoices={recentInvoices} businessId={businessId} />
          <TopSavings items={topSavings} />
        </div>

        <div className="mt-8">
          <ActiveGroupBuys groupBuys={activeGroupBuys} businessId={businessId} />
        </div>
      </div>
    </div>
  )
}
