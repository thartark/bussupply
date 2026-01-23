import { InvoiceUpload } from "@/components/invoice-upload"
import { InvoiceList } from "@/components/invoice-list"
import { sql } from "@/lib/db"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function InvoicesPage({ searchParams }: { searchParams: { businessId?: string } }) {
  const businessId = searchParams.businessId

  if (!businessId) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Business ID Required</CardTitle>
            <CardDescription>Please provide a business ID to access invoices</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  // Fetch business info
  const business = await sql`
    SELECT * FROM businesses WHERE id = ${businessId}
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

  // Fetch invoices
  const invoices = await sql`
    SELECT 
      i.*,
      COUNT(ii.id) as item_count
    FROM invoices i
    LEFT JOIN invoice_items ii ON i.id = ii.invoice_id
    WHERE i.business_id = ${businessId}
    GROUP BY i.id
    ORDER BY i.uploaded_at DESC
  `

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Invoice Management</h1>
          <p className="text-slate-600">Upload and analyze your supplier invoices to discover savings opportunities</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <InvoiceUpload businessId={Number.parseInt(businessId)} />
          </div>

          <div className="lg:col-span-2">
            <InvoiceList invoices={invoices} businessId={Number.parseInt(businessId)} />
          </div>
        </div>
      </div>
    </div>
  )
}
