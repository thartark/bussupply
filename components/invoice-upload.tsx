"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

interface InvoiceUploadProps {
  businessId: number
}

export function InvoiceUpload({ businessId }: InvoiceUploadProps) {
  const { toast } = useToast()
  const router = useRouter()
  const [isUploading, setIsUploading] = useState(false)
  const [fileName, setFileName] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsUploading(true)

    const formData = new FormData(e.currentTarget)

    try {
      const response = await fetch("/api/invoices/upload", {
        method: "POST",
        body: formData,
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Upload failed")
      }

      toast({
        title: "Invoice uploaded successfully",
        description: "You can now add line items to this invoice",
      })

      // Reset form
      e.currentTarget.reset()
      setFileName("")

      // Refresh the page to show the new invoice
      router.refresh()
    } catch (error) {
      toast({
        title: "Upload failed",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      })
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Invoice</CardTitle>
        <CardDescription>Upload a PDF or image of your supplier invoice</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="hidden" name="businessId" value={businessId} />

          <div className="space-y-2">
            <Label htmlFor="invoice_number">Invoice Number</Label>
            <Input id="invoice_number" name="invoice_number" placeholder="INV-2024-001" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="supplier_name">Supplier Name</Label>
            <Input id="supplier_name" name="supplier_name" placeholder="Sysco Food Services" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="invoice_date">Invoice Date</Label>
            <Input id="invoice_date" name="invoice_date" type="date" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="total_amount">Total Amount</Label>
            <Input id="total_amount" name="total_amount" type="number" step="0.01" placeholder="0.00" min="0" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="file">Invoice File (optional)</Label>
            <Input
              id="file"
              name="file"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
            />
            {fileName && <p className="text-sm text-slate-600">Selected: {fileName}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea id="notes" name="notes" placeholder="Additional notes about this invoice" rows={3} />
          </div>

          <Button type="submit" className="w-full" disabled={isUploading}>
            {isUploading ? "Uploading..." : "Upload Invoice"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
