import { NextResponse } from "next/server"
import { IRCTCService } from "@/lib/irctc-api"

export async function GET() {
  try {
    const rateLimitStats = IRCTCService.getRateLimitStats()
    const cacheStats = IRCTCService.getCacheStats()

    return NextResponse.json({
      success: true,
      rateLimitStats,
      cacheStats,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error in stats API:", error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
        success: false,
      },
      { status: 500 },
    )
  }
}
