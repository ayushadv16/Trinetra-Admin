"use client"

import { useState, useCallback } from "react"
import type { Station, Train } from "@/lib/types"

interface APIStats {
  rateLimitStats: {
    requestsInLastHour: number
    remainingRequests: number
    resetTime: Date
  }
  cacheStats: {
    total: number
    active: number
    expired: number
  }
}

export function useIRCTCApi() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [stats, setStats] = useState<APIStats | null>(null)

  const handleApiCall = useCallback(async (apiCall: () => Promise<Response>): Promise<any | null> => {
    setLoading(true)
    setError(null)

    try {
      const response = await apiCall()
      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || "API call failed")
      }

      // Update stats if available
      if (result.rateLimitStats && result.cacheStats) {
        setStats({
          rateLimitStats: result.rateLimitStats,
          cacheStats: result.cacheStats,
        })
      }

      return result.data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error occurred"
      setError(errorMessage)
      console.error("API Error:", errorMessage)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const searchStation = useCallback(
    async (query: string): Promise<Station[] | null> => {
      return handleApiCall(() => fetch(`/api/irctc/search-station?query=${encodeURIComponent(query)}`))
    },
    [handleApiCall],
  )

  const getTrainsBetweenStations = useCallback(
    async (from: string, to: string): Promise<Train[] | null> => {
      return handleApiCall(() => fetch(`/api/irctc/trains-between-stations?from=${from}&to=${to}`))
    },
    [handleApiCall],
  )

  const getLiveTrainStatus = useCallback(
    async (trainNo: string, startDay = 1): Promise<any> => {
      return handleApiCall(() => fetch(`/api/irctc/live-train-status?trainNo=${trainNo}&startDay=${startDay}`))
    },
    [handleApiCall],
  )

  const getStats = useCallback(async (): Promise<APIStats | null> => {
    const result = await handleApiCall(() => fetch("/api/irctc/stats"))
    if (result) {
      setStats(result)
    }
    return result
  }, [handleApiCall])

  return {
    loading,
    error,
    stats,
    searchStation,
    getTrainsBetweenStations,
    getLiveTrainStatus,
    getStats,
  }
}
