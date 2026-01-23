import { QuickSelectProducts } from "@/components/quick-select-products"
import { sql } from "@/lib/db"
import { redirect } from "next/navigation"

export default async function QuickBrowsePage({
  searchParams,
}: {
  searchParams: { businessId?: string }
}) {
  const businessId = searchParams.businessId

  if (!businessId) {
    redirect("/register")
  }

  // Get business details for industry targeting
  const businesses = await sql`
    SELECT b.*, i.name as industry_name, i.id as industry_id
    FROM businesses b
    LEFT JOIN industries i ON b.industry_id = i.id
    WHERE b.id = ${businessId}
  `

  if (businesses.length === 0) {
    redirect("/register")
  }

  const business = businesses[0]

  // Get popular products for this industry - simplified query
  const popularProducts = await sql`
    SELECT 
      s.id,
      s.sku_code,
      s.product_name,
      s.description,
      s.image_url,
      s.current_price,
      s.unit_type,
      c.name as category_name
    FROM skus s
    LEFT JOIN categories c ON s.category_id = c.id
    ORDER BY s.product_name
    LIMIT 20
  `

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-slate-900">Quick Product Selection</h1>
          <p className="text-slate-600 mt-2">Select commonly purchased items for {business.industry_name} businesses</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <QuickSelectProducts
          templates={[]}
          popularProducts={popularProducts}
          onProductsSelected={(skuIds) => {
            console.log("[v0] Selected products:", skuIds)
            // This would redirect to a purchase intent page
          }}
        />
      </div>
    </div>
  )
}
