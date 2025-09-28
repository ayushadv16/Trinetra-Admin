import { type NextRequest, NextResponse } from "next/server"
import { IRCTCService } from "@/lib/irctc-api"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const fromStationCode = searchParams.get("from")
    const toStationCode = searchParams.get("to")

    if (!fromStationCode || !toStationCode) {
      return NextResponse.json({ error: "Both 'from' and 'to' station codes are required" }, { status: 400 })
    }

    const trains = await IRCTCService.getTrainsBetweenStations(fromStationCode, toStationCode)

    return NextResponse.json({
      success: true,
      data: trains,
      rateLimitStats: IRCTCService.getRateLimitStats(),
      cacheStats: IRCTCService.getCacheStats(),
    })
  } catch (error) {
    console.error("Error in trains-between-stations API:", error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
        success: false,
      },
      { status: 500 },
    )
  }
}
