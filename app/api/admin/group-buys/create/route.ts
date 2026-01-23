import { NextResponse } from "next/server"
import { sql, handleDbError } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const {
      sku_id,
      title,
      description,
      start_date,
      end_date,
      min_participants,
      max_participants,
      base_price,
      discounted_price,
      discount_percentage,
    } = body

    // Validate required fields
    if (!sku_id || !title || !start_date || !end_date || !min_participants || !base_price || !discounted_price) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Insert group buy
    const result = await sql`
      INSERT INTO group_buys (
        sku_id,
        title,
        description,
        start_date,
        end_date,
        min_participants,
        max_participants,
        current_participants,
        base_price,
        discounted_price,
        discount_percentage,
        status
      ) VALUES (
        ${sku_id},
        ${title},
        ${description || null},
        ${start_date},
        ${end_date},
        ${min_participants},
        ${max_participants},
        0,
        ${base_price},
        ${discounted_price},
        ${discount_percentage},
        'active'
      )
      RETURNING *
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("[v0] Group buy creation error:", error)
    return NextResponse.json({ error: handleDbError(error) }, { status: 500 })
  }
}
