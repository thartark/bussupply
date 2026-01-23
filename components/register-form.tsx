"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Checkbox } from "@/components/ui/checkbox"

const INDUSTRIES = [
  { value: "1", label: "Restaurant & Food Service" },
  { value: "2", label: "Auto Repair & Service" },
  { value: "3", label: "Healthcare & Medical" },
  { value: "4", label: "Retail & General" },
  { value: "5", label: "Cleaning Services" },
  { value: "6", label: "Manufacturing" },
  { value: "7", label: "Office & Professional" },
]

const COMMON_SUPPLIERS = [
  "Uline",
  "Grainger",
  "Amazon Business",
  "Staples",
  "Office Depot",
  "Sysco",
  "WebstaurantStore",
  "Other",
]

export function RegisterForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>([])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      business_name: formData.get("business_name"),
      contact_name: formData.get("contact_name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      city: formData.get("city"),
      state: formData.get("state"),
      zip_code: formData.get("zip_code"),
      business_size: formData.get("business_size"),
      industry_id: formData.get("industry_id"),
      employee_count: formData.get("employee_count"),
      current_suppliers: selectedSuppliers, // Include suppliers array
    }

    try {
      const response = await fetch("/api/businesses/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Registration failed")
      }

      toast({
        title: "Registration successful!",
        description: "Welcome to BizSupply. Redirecting to your dashboard...",
      })

      setTimeout(() => {
        router.push(`/dashboard?businessId=${result.id}`)
      }, 1500)
    } catch (error) {
      toast({
        title: "Registration failed",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleSupplier = (supplier: string) => {
    setSelectedSuppliers((prev) => (prev.includes(supplier) ? prev.filter((s) => s !== supplier) : [...prev, supplier]))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="business_name">Business Name *</Label>
            <Input id="business_name" name="business_name" placeholder="Acme Restaurant Supply" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact_name">Contact Name *</Label>
            <Input id="contact_name" name="contact_name" placeholder="John Doe" required />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input id="email" name="email" type="email" placeholder="john@acme.com" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" name="phone" type="tel" placeholder="(555) 123-4567" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="address">Street Address *</Label>
          <Input id="address" name="address" placeholder="123 Main St" required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="city">City *</Label>
            <Input id="city" name="city" placeholder="New York" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="state">State *</Label>
            <Input id="state" name="state" placeholder="NY" maxLength={2} required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="zip_code">ZIP Code *</Label>
            <Input id="zip_code" name="zip_code" placeholder="10001" required />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="industry_id">Industry Type *</Label>
          <Select name="industry_id" required>
            <SelectTrigger id="industry_id">
              <SelectValue placeholder="Select your industry" />
            </SelectTrigger>
            <SelectContent>
              {INDUSTRIES.map((industry) => (
                <SelectItem key={industry.value} value={industry.value}>
                  {industry.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-sm text-muted-foreground">{"We'll recommend common supplies for your industry"}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="business_size">Business Size *</Label>
            <Select name="business_size" required>
              <SelectTrigger id="business_size">
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="small">Small (1-50 employees)</SelectItem>
                <SelectItem value="medium">Medium (51-250 employees)</SelectItem>
                <SelectItem value="large">Large (251+ employees)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="employee_count">Number of Employees *</Label>
            <Input id="employee_count" name="employee_count" type="number" min="1" placeholder="25" required />
          </div>
        </div>

        <div className="space-y-3">
          <Label>Current Suppliers (select all that apply)</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {COMMON_SUPPLIERS.map((supplier) => (
              <div key={supplier} className="flex items-center space-x-2">
                <Checkbox
                  id={`supplier-${supplier}`}
                  checked={selectedSuppliers.includes(supplier)}
                  onCheckedChange={() => toggleSupplier(supplier)}
                />
                <label
                  htmlFor={`supplier-${supplier}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {supplier}
                </label>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{"This helps us compare your current prices"}</p>
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Creating Account..." : "Create Account"}
      </Button>

      <p className="text-sm text-muted-foreground text-center">
        By registering, you agree to our Terms of Service and Privacy Policy
      </p>
    </form>
  )
}
