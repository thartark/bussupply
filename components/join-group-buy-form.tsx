"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"
import { AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface JoinGroupBuyFormProps {
  groupBuyId: number
  businessId: number
  discountedPrice: number
  unitType: string
}

export function JoinGroupBuyForm({ groupBuyId, businessId, discountedPrice, unitType }: JoinGroupBuyFormProps) {
  const { toast } = useToast()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const totalPrice = quantity * discountedPrice

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    const data = {
      group_buy_id: groupBuyId,
      business_id: businessId,
      quantity,
      estimated_price: totalPrice,
    }

    try {
      const response = await fetch("/api/group-buys/commit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to join group buy")
      }

      toast({
        title: "Commitment received!",
        description: "You've pledged to this group buy. We'll notify you when it closes.",
      })

      router.refresh()
    } catch (error) {
      toast({
        title: "Failed to commit",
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
        <CardTitle>Pledge to This Group Buy</CardTitle>
        <CardDescription>Commit your quantity - no payment required now</CardDescription>
      </CardHeader>
      <CardContent>
        <Alert className="mb-4 bg-blue-50 border-blue-200">
          <AlertCircle className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-sm text-blue-900">
            <strong>This is NOT a binding order.</strong> You&apos;re pledging interest to help reach the group
            discount. Final checkout happens only after the campaign closes.
          </AlertDescription>
        </Alert>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity ({unitType})</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Number.parseInt(e.target.value) || 1)}
              required
            />
          </div>

          <div className="bg-slate-50 rounded-lg p-3 space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Estimated price per {unitType}</span>
              <span className="font-medium">${discountedPrice.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Quantity</span>
              <span className="font-medium">{quantity}</span>
            </div>
            <div className="pt-2 border-t flex items-center justify-between">
              <span className="font-semibold text-slate-900">Estimated Total</span>
              <span className="text-xl font-bold text-emerald-600">${totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Pledge My Commitment"}
          </Button>

          <p className="text-xs text-slate-600 text-center">
            No payment required now. You&apos;ll receive a checkout link when the campaign closes with final pricing.
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
