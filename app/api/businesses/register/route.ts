import { NextResponse } from "next/server"
import { sql, handleDbError } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const {
      business_name,
      contact_name,
      email,
      phone,
      address,
      city,
      state,
      zip_code,
      business_size,
      industry_id,
      employee_count,
      current_suppliers,
    } = body

    // Validate required fields
    if (!business_name || !contact_name || !email || !business_size || !zip_code || !industry_id || !employee_count) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Check if email already exists
    const existingBusiness = await sql`
      SELECT id FROM businesses WHERE email = ${email}
    `

    if (existingBusiness.length > 0) {
      return NextResponse.json({ error: "A business with this email already exists" }, { status: 409 })
    }

    const result = await sql`
      INSERT INTO businesses (
        business_name,
        contact_name,
        email,
        phone,
        address,
        city,
        state,
        zip_code,
        business_size,
        industry_id,
        employee_count,
        current_suppliers,
        status
      ) VALUES (
        ${business_name},
        ${contact_name},
        ${email},
        ${phone || null},
        ${address || null},
        ${city || null},
        ${state || null},
        ${zip_code},
        ${business_size},
        ${industry_id},
        ${employee_count},
        ${current_suppliers || []},
        'active'
      )
      RETURNING id, business_name, email, status
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("[v0] Registration error:", error)
    return NextResponse.json({ error: handleDbError(error) }, { status: 500 })
  }
}
