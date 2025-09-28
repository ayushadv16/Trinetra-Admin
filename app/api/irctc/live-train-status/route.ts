import { type NextRequest, NextResponse } from "next/server"
import { IRCTCService } from "@/lib/irctc-api"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const trainNo = searchParams.get("trainNo")
    const startDay = Number.parseInt(searchParams.get("startDay") || "1")

    if (!trainNo) {
      return NextResponse.json({ error: "trainNo parameter is required" }, { status: 400 })
    }

    const status = await IRCTCService.getLiveTrainStatus(trainNo, startDay)

    return NextResponse.json({
      success: true,
      data: status,
      rateLimitStats: IRCTCService.getRateLimitStats(),
      cacheStats: IRCTCService.getCacheStats(),
    })
  } catch (error) {
    console.error("Error in live-train-status API:", error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
        success: false,
      },
      { status: 500 },
    )
  }
}
