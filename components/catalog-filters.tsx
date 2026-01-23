"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Category {
  id: number
  name: string
  description?: string
}

interface CatalogFiltersProps {
  categories: Category[]
  selectedCategory?: string
}

export function CatalogFilters({ categories, selectedCategory }: CatalogFiltersProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Categories</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <Link href="/catalog">
          <Button variant={!selectedCategory ? "default" : "ghost"} className="w-full justify-start">
            All Products
          </Button>
        </Link>

        {categories.map((category) => (
          <Link key={category.id} href={`/catalog?category=${category.id}`}>
            <Button
              variant={selectedCategory === String(category.id) ? "default" : "ghost"}
              className="w-full justify-start"
            >
              {category.name}
            </Button>
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}
