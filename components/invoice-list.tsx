import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface Invoice {
  id: number
  invoice_number?: string
  supplier_name?: string
  invoice_date?: Date
  total_amount?: string
  status: string
  uploaded_at: Date
  item_count: number
}

interface InvoiceListProps {
  invoices: Invoice[]
  businessId: number
}

export function InvoiceList({ invoices, businessId }: InvoiceListProps) {
  if (invoices.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <div className="mb-4">
            <svg className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No invoices yet</h3>
          <p className="text-slate-600">Upload your first invoice to start comparing prices</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Invoices</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {invoices.map((invoice) => {
            const statusColors = {
              pending: "bg-yellow-100 text-yellow-800",
              processed: "bg-emerald-100 text-emerald-800",
              archived: "bg-slate-100 text-slate-800",
            }

            return (
              <div key={invoice.id} className="border rounded-lg p-4 hover:border-slate-300 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {invoice.invoice_number || `Invoice #${invoice.id}`}
                    </h3>
                    {invoice.supplier_name && <p className="text-sm text-slate-600">{invoice.supplier_name}</p>}
                  </div>
                  <Badge className={statusColors[invoice.status as keyof typeof statusColors]}>{invoice.status}</Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                  {invoice.invoice_date && (
                    <div>
                      <p className="text-slate-500">Date</p>
                      <p className="font-medium">{new Date(invoice.invoice_date).toLocaleDateString()}</p>
                    </div>
                  )}
                  {invoice.total_amount && (
                    <div>
                      <p className="text-slate-500">Total</p>
                      <p className="font-medium">${Number.parseFloat(invoice.total_amount).toFixed(2)}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-slate-500">Line Items</p>
                    <p className="font-medium">{invoice.item_count}</p>
                  </div>
                  <div>
                    <p className="text-slate-500">Uploaded</p>
                    <p className="font-medium">{new Date(invoice.uploaded_at).toLocaleDateString()}</p>
                  </div>
                </div>

                <Link href={`/invoices/${invoice.id}?businessId=${businessId}`}>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </Link>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
