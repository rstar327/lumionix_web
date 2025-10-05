// Example: /app/api/track/route.js (App Router)
import { NextResponse } from 'next/server'

export async function POST(req) {
  try {
    const body = await req.json()

    const { event, utmParams, timestamp, additionalData } = body

    console.log('Track Event:', {
      event,
      utmParams,
      timestamp,
      additionalData,
    })

    // Optional: Save to Supabase or log to an external tool

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error in /api/track:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
