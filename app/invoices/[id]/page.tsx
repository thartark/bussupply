import { InvoiceDetails } from "@/components/invoice-details"
import { AddInvoiceItem } from "@/components/add-invoice-item"
import { sql } from "@/lib/db"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function InvoiceDetailPage({
  params,
  searchParams,
}: {
  params: { id: string }
  searchParams: { businessId?: string }
}) {
  const invoiceId = params.id
  const businessId = searchParams.businessId

  // Fetch invoice
  const invoices = await sql`
    SELECT * FROM invoices WHERE id = ${invoiceId}
  `

  if (invoices.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Invoice Not Found</CardTitle>
            <CardDescription>The specified invoice does not exist</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  const invoice = invoices[0]

  // Fetch invoice items with matched SKU details
  const items = await sql`
    SELECT 
      ii.*,
      s.product_name as matched_product_name,
      s.our_price as matched_our_price,
      s.sku_code as matched_sku_code
    FROM invoice_items ii
    LEFT JOIN skus s ON ii.matched_sku_id = s.id
    WHERE ii.invoice_id = ${invoiceId}
    ORDER BY ii.created_at DESC
  `

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            {invoice.invoice_number || `Invoice #${invoice.id}`}
          </h1>
          <p className="text-slate-600">Add line items and match products to see potential savings</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <AddInvoiceItem invoiceId={Number.parseInt(invoiceId)} />
          </div>

          <div className="lg:col-span-2">
            <InvoiceDetails invoice={invoice} items={items} businessId={businessId} />
          </div>
        </div>
      </div>
    </div>
  )
}
