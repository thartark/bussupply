import { NextResponse } from "next/server"
import { sql, handleDbError } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const { invoice_id, product_description, quantity, unit_price, total_price } = body

    // Validate required fields
    if (!invoice_id || !product_description || !quantity || !unit_price) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Try to find matching SKU based on product description
    const matchedSkus = await sql`
      SELECT id, our_price 
      FROM skus 
      WHERE 
        is_active = true
        AND (
          LOWER(product_name) LIKE LOWER(${"%" + product_description + "%"})
          OR LOWER(description) LIKE LOWER(${"%" + product_description + "%"})
        )
      LIMIT 1
    `

    let matchedSkuId = null
    let potentialSavings = null

    if (matchedSkus.length > 0) {
      matchedSkuId = matchedSkus[0].id
      const ourPrice = Number.parseFloat(matchedSkus[0].our_price)
      const currentUnitPrice = Number.parseFloat(unit_price)
      const savingsPerUnit = currentUnitPrice - ourPrice

      if (savingsPerUnit > 0) {
        potentialSavings = savingsPerUnit * quantity
      }
    }

    // Insert invoice item
    const result = await sql`
      INSERT INTO invoice_items (
        invoice_id,
        product_description,
        quantity,
        unit_price,
        total_price,
        matched_sku_id,
        potential_savings
      ) VALUES (
        ${invoice_id},
        ${product_description},
        ${quantity},
        ${unit_price},
        ${total_price},
        ${matchedSkuId},
        ${potentialSavings}
      )
      RETURNING *
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("[v0] Invoice item error:", error)
    return NextResponse.json({ error: handleDbError(error) }, { status: 500 })
  }
}
