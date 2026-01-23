import { NextResponse } from "next/server"
import { sql, handleDbError } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { group_buy_id, business_id, quantity, estimated_price } = body

    if (!group_buy_id || !business_id || !quantity || !estimated_price) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Check if group buy exists and is active
    const groupBuy = await sql`
      SELECT * FROM group_buys 
      WHERE id = ${group_buy_id} 
        AND status = 'active' 
        AND end_date > NOW()
    `

    if (groupBuy.length === 0) {
      return NextResponse.json({ error: "Group buy not found or has ended" }, { status: 404 })
    }

    // Check if business already committed
    const existingCommitment = await sql`
      SELECT id FROM commitments 
      WHERE group_buy_id = ${group_buy_id} 
        AND business_id = ${business_id}
    `

    if (existingCommitment.length > 0) {
      // Update existing commitment
      const result = await sql`
        UPDATE commitments 
        SET quantity = ${quantity},
            estimated_price = ${estimated_price},
            updated_at = NOW()
        WHERE group_buy_id = ${group_buy_id} 
          AND business_id = ${business_id}
        RETURNING *
      `
      return NextResponse.json(result[0])
    }

    // Create new commitment (non-binding pledge)
    const result = await sql`
      INSERT INTO commitments (
        group_buy_id,
        business_id,
        quantity,
        estimated_price,
        status,
        is_binding
      ) VALUES (
        ${group_buy_id},
        ${business_id},
        ${quantity},
        ${estimated_price},
        'pledged',
        false
      )
      RETURNING *
    `

    // Update group buy participant count
    const participantCount = await sql`
      SELECT COUNT(DISTINCT business_id) as count 
      FROM commitments 
      WHERE group_buy_id = ${group_buy_id} 
        AND status = 'pledged'
    `

    await sql`
      UPDATE group_buys 
      SET current_participants = ${participantCount[0].count}
      WHERE id = ${group_buy_id}
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("[v0] Commitment error:", error)
    return NextResponse.json({ error: handleDbError(error) }, { status: 500 })
  }
}
