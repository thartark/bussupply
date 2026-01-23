"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import Image from "next/image"

interface Product {
  id: number
  sku_code: string
  product_name: string
  description?: string
  image_url?: string
  current_price: string
  unit_type: string
  category_name?: string
}

interface Template {
  id: number
  template_name: string
  description?: string
  products: Product[]
}

interface QuickSelectProductsProps {
  templates: Template[]
  popularProducts: Product[]
  onProductsSelected: (skuIds: number[]) => void
}

export function QuickSelectProducts({ templates, popularProducts, onProductsSelected }: QuickSelectProductsProps) {
  const [selectedProducts, setSelectedProducts] = useState<Set<number>>(new Set())
  const [activeTab, setActiveTab] = useState<"templates" | "popular">("templates")

  const toggleProduct = (productId: number) => {
    const newSelected = new Set(selectedProducts)
    if (newSelected.has(productId)) {
      newSelected.delete(productId)
    } else {
      newSelected.add(productId)
    }
    setSelectedProducts(newSelected)
  }

  const handleContinue = () => {
    onProductsSelected(Array.from(selectedProducts))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Product Selection</CardTitle>
        <CardDescription>Select from commonly purchased items in your industry</CardDescription>

        <div className="flex gap-2 mt-4">
          <Button
            variant={activeTab === "templates" ? "default" : "outline"}
            onClick={() => setActiveTab("templates")}
            size="sm"
          >
            Industry Packs
          </Button>
          <Button
            variant={activeTab === "popular" ? "default" : "outline"}
            onClick={() => setActiveTab("popular")}
            size="sm"
          >
            Popular Items
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {activeTab === "templates" && templates.length > 0 && (
          <div className="space-y-4">
            {templates.map((template) => (
              <div key={template.id} className="border rounded-lg p-4">
                <h3 className="font-semibold text-slate-900 mb-1">{template.template_name}</h3>
                {template.description && <p className="text-sm text-slate-600 mb-3">{template.description}</p>}
                <div className="space-y-2">
                  {template.products.map((product) => (
                    <label
                      key={product.id}
                      className="flex items-center gap-3 p-2 rounded hover:bg-slate-50 cursor-pointer"
                    >
                      <Checkbox
                        checked={selectedProducts.has(product.id)}
                        onCheckedChange={() => toggleProduct(product.id)}
                      />
                      <div className="flex-1 flex items-center gap-3">
                        <div className="w-12 h-12 relative bg-slate-100 rounded flex-shrink-0">
                          <Image
                            src={product.image_url || "/placeholder.svg?height=48&width=48"}
                            alt={product.product_name}
                            fill
                            className="object-cover rounded"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">{product.product_name}</p>
                          <p className="text-xs text-slate-600">
                            {product.sku_code} • ${Number.parseFloat(product.current_price).toFixed(2)}/
                            {product.unit_type}
                          </p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "popular" && (
          <div className="space-y-2">
            {popularProducts.map((product) => (
              <label
                key={product.id}
                className="flex items-center gap-3 p-3 rounded-lg border hover:border-slate-400 cursor-pointer transition-colors"
              >
                <Checkbox
                  checked={selectedProducts.has(product.id)}
                  onCheckedChange={() => toggleProduct(product.id)}
                />
                <div className="flex-1 flex items-center gap-3">
                  <div className="w-16 h-16 relative bg-slate-100 rounded flex-shrink-0">
                    <Image
                      src={product.image_url || "/placeholder.svg?height=64&width=64"}
                      alt={product.product_name}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900">{product.product_name}</p>
                    {product.category_name && (
                      <Badge variant="outline" className="text-xs mt-1">
                        {product.category_name}
                      </Badge>
                    )}
                    <p className="text-sm text-slate-600 mt-1">
                      {product.sku_code} • ${Number.parseFloat(product.current_price).toFixed(2)}/{product.unit_type}
                    </p>
                  </div>
                </div>
              </label>
            ))}
          </div>
        )}

        {selectedProducts.size > 0 && (
          <div className="flex items-center justify-between pt-4 border-t">
            <p className="text-sm text-slate-600">
              {selectedProducts.size} {selectedProducts.size === 1 ? "product" : "products"} selected
            </p>
            <Button onClick={handleContinue}>Continue with Selected Items</Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
