"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

interface AddInvoiceItemProps {
  invoiceId: number
}

export function AddInvoiceItem({ invoiceId }: AddInvoiceItemProps) {
  const { toast } = useToast()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const quantity = Number.parseFloat(formData.get("quantity") as string)
    const unitPrice = Number.parseFloat(formData.get("unit_price") as string)

    const data = {
      invoice_id: invoiceId,
      product_description: formData.get("product_description"),
      quantity,
      unit_price: unitPrice,
      total_price: quantity * unitPrice,
    }

    try {
      const response = await fetch("/api/invoices/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to add item")
      }

      toast({
        title: "Item added successfully",
        description: result.potential_savings
          ? `Potential savings: $${result.potential_savings.toFixed(2)}`
          : "Item added to invoice",
      })

      // Reset form
      e.currentTarget.reset()

      // Refresh to show new item
      router.refresh()
    } catch (error) {
      toast({
        title: "Failed to add item",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add Line Item</CardTitle>
        <CardDescription>Enter product details from your invoice</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="product_description">Product Description *</Label>
            <Input
              id="product_description"
              name="product_description"
              placeholder="e.g., Toilet Paper 2-ply"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity *</Label>
            <Input id="quantity" name="quantity" type="number" min="1" step="1" placeholder="1" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="unit_price">Unit Price *</Label>
            <Input id="unit_price" name="unit_price" type="number" min="0" step="0.01" placeholder="0.00" required />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Adding..." : "Add Item"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
