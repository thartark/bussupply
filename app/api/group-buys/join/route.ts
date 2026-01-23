import { NextResponse } from "next/server"
import { sql, handleDbError } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const { group_buy_id, business_id, quantity, total_price } = body

    // Validate required fields
    if (!group_buy_id || !business_id || !quantity) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Check if already participating
    const existing = await sql`
      SELECT id FROM group_buy_participants
      WHERE group_buy_id = ${group_buy_id} AND business_id = ${business_id}
    `

    if (existing.length > 0) {
      return NextResponse.json({ error: "Already participating in this group buy" }, { status: 409 })
    }

    // Check group buy status and capacity
    const groupBuy = await sql`
      SELECT * FROM group_buys WHERE id = ${group_buy_id}
    `

    if (groupBuy.length === 0) {
      return NextResponse.json({ error: "Group buy not found" }, { status: 404 })
    }

    if (groupBuy[0].status !== "active") {
      return NextResponse.json({ error: "Group buy is not active" }, { status: 400 })
    }

    if (groupBuy[0].max_participants && groupBuy[0].current_participants >= groupBuy[0].max_participants) {
      return NextResponse.json({ error: "Group buy is at full capacity" }, { status: 400 })
    }

    // Insert participant
    const result = await sql`
      INSERT INTO group_buy_participants (
        group_buy_id,
        business_id,
        quantity,
        total_price,
        payment_status
      ) VALUES (
        ${group_buy_id},
        ${business_id},
        ${quantity},
        ${total_price},
        'pending'
      )
      RETURNING *
    `

    // Update participant count
    await sql`
      UPDATE group_buys
      SET current_participants = current_participants + 1
      WHERE id = ${group_buy_id}
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("[v0] Group buy join error:", error)
    return NextResponse.json({ error: handleDbError(error) }, { status: 500 })
  }
}
