import { sql } from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const groupBuyId = searchParams.get("groupBuyId")

    if (!groupBuyId) {
      return NextResponse.json({ error: "Group buy ID required" }, { status: 400 })
    }

    // Get price tiers for this group buy
    const tiers = await sql`
      SELECT * FROM group_buy_price_tiers
      WHERE group_buy_id = ${groupBuyId}
      ORDER BY min_quantity ASC
    `

    // Get current commitment totals
    const totals = await sql`
      SELECT 
        COALESCE(SUM(quantity), 0) as total_quantity,
        COUNT(DISTINCT business_id) as total_participants
      FROM commitments
      WHERE group_buy_id = ${groupBuyId} AND status = 'pledged'
    `

    return NextResponse.json({
      tiers,
      currentQuantity: Number(totals[0]?.total_quantity || 0),
      currentParticipants: Number(totals[0]?.total_participants || 0),
    })
  } catch (error) {
    console.error("[v0] Error fetching price tiers:", error)
    return NextResponse.json({ error: "Failed to fetch price tiers" }, { status: 500 })
  }
}
