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
  notes?: string
}

interface InvoiceItem {
  id: number
  product_description: string
  quantity: number
  unit_price: string
  total_price: string
  matched_sku_id?: number
  matched_product_name?: string
  matched_our_price?: string
  matched_sku_code?: string
  potential_savings?: string
}

interface InvoiceDetailsProps {
  invoice: Invoice
  items: InvoiceItem[]
  businessId?: string
}

export function InvoiceDetails({ invoice, items, businessId }: InvoiceDetailsProps) {
  const totalCurrentSpend = items.reduce((sum, item) => sum + Number.parseFloat(item.total_price), 0)
  const totalPotentialSavings = items.reduce(
    (sum, item) => sum + (item.potential_savings ? Number.parseFloat(item.potential_savings) : 0),
    0,
  )

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Invoice Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {invoice.supplier_name && (
              <div>
                <p className="text-sm text-slate-500 mb-1">Supplier</p>
                <p className="font-semibold">{invoice.supplier_name}</p>
              </div>
            )}
            {invoice.invoice_date && (
              <div>
                <p className="text-sm text-slate-500 mb-1">Date</p>
                <p className="font-semibold">{new Date(invoice.invoice_date).toLocaleDateString()}</p>
              </div>
            )}
            {invoice.total_amount && (
              <div>
                <p className="text-sm text-slate-500 mb-1">Total Amount</p>
                <p className="font-semibold">${Number.parseFloat(invoice.total_amount).toFixed(2)}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-slate-500 mb-1">Status</p>
              <Badge>{invoice.status}</Badge>
            </div>
          </div>
          {invoice.notes && (
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-slate-500 mb-1">Notes</p>
              <p className="text-sm">{invoice.notes}</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Line Items ({items.length})</CardTitle>
            {businessId && (
              <Link href={`/invoices?businessId=${businessId}`}>
                <Button variant="outline" size="sm">
                  Back to Invoices
                </Button>
              </Link>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {items.length === 0 ? (
            <div className="text-center py-8 text-slate-600">
              <p>No line items yet. Add items from the form on the left.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900">{item.product_description}</h4>
                      {item.matched_product_name && (
                        <p className="text-sm text-emerald-600 mt-1">
                          Matched: {item.matched_product_name} ({item.matched_sku_code})
                        </p>
                      )}
                    </div>
                    {item.potential_savings && Number.parseFloat(item.potential_savings) > 0 && (
                      <Badge className="bg-emerald-500">
                        Save ${Number.parseFloat(item.potential_savings).toFixed(2)}
                      </Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-slate-500">Quantity</p>
                      <p className="font-medium">{item.quantity}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Unit Price</p>
                      <p className="font-medium">${Number.parseFloat(item.unit_price).toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Total</p>
                      <p className="font-medium">${Number.parseFloat(item.total_price).toFixed(2)}</p>
                    </div>
                  </div>

                  {item.matched_our_price && (
                    <div className="mt-3 pt-3 border-t text-sm">
                      <p className="text-slate-600">
                        Our price:{" "}
                        <span className="font-semibold text-emerald-600">
                          ${Number.parseFloat(item.matched_our_price).toFixed(2)}
                        </span>{" "}
                        per unit
                      </p>
                    </div>
                  )}
                </div>
              ))}

              {totalPotentialSavings > 0 && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-600">Current Spend</p>
                      <p className="text-2xl font-bold text-slate-900">${totalCurrentSpend.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-emerald-600">Potential Savings</p>
                      <p className="text-2xl font-bold text-emerald-600">${totalPotentialSavings.toFixed(2)}</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 mt-2">
                    You could save {((totalPotentialSavings / totalCurrentSpend) * 100).toFixed(1)}% by switching to our
                    suppliers
                  </p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
