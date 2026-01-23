import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface Invoice {
  id: number
  invoice_number?: string
  supplier_name?: string
  uploaded_at: Date
  item_count: number
  potential_savings: string
}

interface RecentInvoicesProps {
  invoices: Invoice[]
  businessId: string
}

export function RecentInvoices({ invoices, businessId }: RecentInvoicesProps) {
  if (invoices.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Invoices</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-slate-600 mb-4">No invoices uploaded yet</p>
          <Link href={`/invoices?businessId=${businessId}`}>
            <Button>Upload Your First Invoice</Button>
          </Link>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Invoices</CardTitle>
          <Link href={`/invoices?businessId=${businessId}`}>
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {invoices.map((invoice) => {
            const savings = Number.parseFloat(invoice.potential_savings || "0")
            return (
              <div
                key={invoice.id}
                className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50"
              >
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900">{invoice.invoice_number || `Invoice #${invoice.id}`}</h4>
                  <p className="text-sm text-slate-600">{invoice.supplier_name || "Unknown Supplier"}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {new Date(invoice.uploaded_at).toLocaleDateString()} • {invoice.item_count} items
                  </p>
                </div>
                <div className="text-right">
                  {savings > 0 ? (
                    <Badge className="bg-emerald-500 mb-2">Save ${savings.toFixed(2)}</Badge>
                  ) : (
                    <Badge variant="outline" className="mb-2">
                      No Match
                    </Badge>
                  )}
                  <Link href={`/invoices/${invoice.id}?businessId=${businessId}`}>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
