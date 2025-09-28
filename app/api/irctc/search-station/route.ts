import { type NextRequest, NextResponse } from "next/server"
import { IRCTCService } from "@/lib/irctc-api"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("query")

    if (!query) {
      return NextResponse.json({ error: "Query parameter is required" }, { status: 400 })
    }

    const stations = await IRCTCService.searchStation(query)

    return NextResponse.json({
      success: true,
      data: stations,
      rateLimitStats: IRCTCService.getRateLimitStats(),
      cacheStats: IRCTCService.getCacheStats(),
    })
  } catch (error) {
    console.error("Error in search-station API:", error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
        success: false,
      },
      { status: 500 },
    )
  }
}
