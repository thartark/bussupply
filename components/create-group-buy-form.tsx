"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

interface SKU {
  id: number
  sku_code: string
  product_name: string
  category_name?: string
  our_price: string
}

interface CreateGroupBuyFormProps {
  skus: SKU[]
}

export function CreateGroupBuyForm({ skus }: CreateGroupBuyFormProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedSkuId, setSelectedSkuId] = useState<string>("")
  const [basePrice, setBasePrice] = useState("")
  const [discountedPrice, setDiscountedPrice] = useState("")

  const selectedSku = skus.find((sku) => sku.id === Number.parseInt(selectedSkuId))

  function handleSkuChange(skuId: string) {
    setSelectedSkuId(skuId)
    const sku = skus.find((s) => s.id === Number.parseInt(skuId))
    if (sku) {
      setBasePrice(sku.our_price)
      // Suggest 15% discount as default
      const suggested = Number.parseFloat(sku.our_price) * 0.85
      setDiscountedPrice(suggested.toFixed(2))
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const discountPercentage = (
      ((Number.parseFloat(basePrice) - Number.parseFloat(discountedPrice)) / Number.parseFloat(basePrice)) *
      100
    ).toFixed(2)

    const data = {
      sku_id: selectedSkuId,
      title: formData.get("title"),
      description: formData.get("description"),
      start_date: new Date(formData.get("start_date") as string).toISOString(),
      end_date: new Date(formData.get("end_date") as string).toISOString(),
      min_participants: formData.get("min_participants"),
      max_participants: formData.get("max_participants") || null,
      base_price: basePrice,
      discounted_price: discountedPrice,
      discount_percentage: discountPercentage,
    }

    try {
      const response = await fetch("/api/admin/group-buys/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to create group buy")
      }

      toast({
        title: "Group buy created!",
        description: "Your campaign is now live",
      })

      router.push("/admin")
    } catch (error) {
      toast({
        title: "Creation failed",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <CardContent>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="sku_id">Product *</Label>
          <Select name="sku_id" value={selectedSkuId} onValueChange={handleSkuChange} required>
            <SelectTrigger id="sku_id">
              <SelectValue placeholder="Select a product" />
            </SelectTrigger>
            <SelectContent>
              {skus.map((sku) => (
                <SelectItem key={sku.id} value={String(sku.id)}>
                  {sku.product_name} ({sku.sku_code}) - ${Number.parseFloat(sku.our_price).toFixed(2)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {selectedSku && (
            <p className="text-sm text-slate-600">
              {selectedSku.category_name} • Current price: ${Number.parseFloat(selectedSku.our_price).toFixed(2)}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="title">Campaign Title *</Label>
          <Input id="title" name="title" placeholder="e.g., Spring Cleaning Supplies Bulk Buy" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" name="description" placeholder="Describe the campaign and benefits..." rows={3} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="start_date">Start Date *</Label>
            <Input id="start_date" name="start_date" type="datetime-local" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="end_date">End Date *</Label>
            <Input id="end_date" name="end_date" type="datetime-local" required />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="min_participants">Minimum Participants *</Label>
            <Input id="min_participants" name="min_participants" type="number" min="1" placeholder="5" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="max_participants">Maximum Participants</Label>
            <Input id="max_participants" name="max_participants" type="number" min="1" placeholder="Optional" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="base_price">Base Price *</Label>
            <Input
              id="base_price"
              name="base_price"
              type="number"
              step="0.01"
              min="0"
              value={basePrice}
              onChange={(e) => setBasePrice(e.target.value)}
              placeholder="0.00"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="discounted_price">Group Buy Price *</Label>
            <Input
              id="discounted_price"
              name="discounted_price"
              type="number"
              step="0.01"
              min="0"
              value={discountedPrice}
              onChange={(e) => setDiscountedPrice(e.target.value)}
              placeholder="0.00"
              required
            />
          </div>
        </div>

        {basePrice && discountedPrice && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
            <p className="text-sm text-emerald-900 font-medium">
              Discount:{" "}
              {(
                ((Number.parseFloat(basePrice) - Number.parseFloat(discountedPrice)) / Number.parseFloat(basePrice)) *
                100
              ).toFixed(1)}
              % • Savings: ${(Number.parseFloat(basePrice) - Number.parseFloat(discountedPrice)).toFixed(2)} per unit
            </p>
          </div>
        )}

        <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Creating Campaign..." : "Create Group Buy Campaign"}
        </Button>
      </form>
    </CardContent>
  )
}
