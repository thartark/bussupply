import { CatalogGrid } from "@/components/catalog-grid"
import { CatalogFilters } from "@/components/catalog-filters"
import { sql } from "@/lib/db"

export default async function CatalogPage({ searchParams }: { searchParams: { category?: string } }) {
  const categoryId = searchParams.category

  // Fetch categories for filter
  const categories = await sql`
    SELECT * FROM categories ORDER BY name
  `

  // Fetch SKUs with optional category filter
  const skus = categoryId
    ? await sql`
        SELECT s.*, c.name as category_name
        FROM skus s
        LEFT JOIN categories c ON s.category_id = c.id
        WHERE s.is_active = true AND s.category_id = ${categoryId}
        ORDER BY s.product_name
      `
    : await sql`
        SELECT s.*, c.name as category_name
        FROM skus s
        LEFT JOIN categories c ON s.category_id = c.id
        WHERE s.is_active = true
        ORDER BY s.product_name
      `

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Product Catalog</h1>
          <p className="text-slate-600">Browse our complete selection of business supplies at wholesale prices</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 flex-shrink-0">
            <CatalogFilters categories={categories} selectedCategory={categoryId} />
          </aside>

          <main className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-slate-600">
                {skus.length} {skus.length === 1 ? "product" : "products"} available
              </p>
            </div>

            <CatalogGrid skus={skus} />
          </main>
        </div>
      </div>
    </div>
  )
}
