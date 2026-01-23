import { NextResponse } from "next/server"
import { sql, handleDbError } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const formData = await request.formData()

    const businessId = formData.get("businessId")
    const invoiceNumber = formData.get("invoice_number")
    const supplierName = formData.get("supplier_name")
    const invoiceDate = formData.get("invoice_date")
    const totalAmount = formData.get("total_amount")
    const notes = formData.get("notes")

    // Validate required fields
    if (!businessId) {
      return NextResponse.json({ error: "Business ID is required" }, { status: 400 })
    }

    // Insert invoice record
    const result = await sql`
      INSERT INTO invoices (
        business_id,
        invoice_number,
        supplier_name,
        invoice_date,
        total_amount,
        notes,
        status
      ) VALUES (
        ${businessId},
        ${invoiceNumber || null},
        ${supplierName || null},
        ${invoiceDate || null},
        ${totalAmount || null},
        ${notes || null},
        'pending'
      )
      RETURNING *
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("[v0] Invoice upload error:", error)
    return NextResponse.json({ error: handleDbError(error) }, { status: 500 })
  }
}
