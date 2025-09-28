import type { IRCTCApiResponse, Station, Train } from "./types"
import { cache } from "./cache"

const IRCTC_BASE_URL = "https://irctc1.p.rapidapi.com"
const API_KEY = "e0d04a00e0msh6a4925dc93fab6ep179ec8jsncc02d7cd14d9"
const API_HOST = "irctc1.p.rapidapi.com"

// Rate limiting: 1000 requests per hour = ~16.67 requests per minute
class RateLimiter {
  private requests: number[] = []
  private readonly maxRequests = 1000
  private readonly windowMs = 60 * 60 * 1000 // 1 hour

  canMakeRequest(): boolean {
    const now = Date.now()
    // Remove requests older than 1 hour
    this.requests = this.requests.filter((time) => now - time < this.windowMs)

    return this.requests.length < this.maxRequests
  }

  recordRequest(): void {
    this.requests.push(Date.now())
  }

  getStats() {
    const now = Date.now()
    this.requests = this.requests.filter((time) => now - time < this.windowMs)

    return {
      requestsInLastHour: this.requests.length,
      remainingRequests: this.maxRequests - this.requests.length,
      resetTime: new Date(now + this.windowMs),
    }
  }
}

const rateLimiter = new RateLimiter()

async function makeIRCTCRequest<T>(endpoint: string, cacheKey: string, cacheTTL: number): Promise<T> {
  // Check cache first
  const cachedData = cache.get<T>(cacheKey)
  if (cachedData) {
    console.log(`[IRCTC API] Cache hit for ${cacheKey}`)
    return cachedData
  }

  // Check rate limit
  if (!rateLimiter.canMakeRequest()) {
    const stats = rateLimiter.getStats()
    throw new Error(
      `Rate limit exceeded. ${stats.remainingRequests} requests remaining. Reset at ${stats.resetTime.toISOString()}`,
    )
  }

  try {
    console.log(`[IRCTC API] Making request to ${endpoint}`)

    const response = await fetch(`${IRCTC_BASE_URL}${endpoint}`, {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": API_KEY,
        "X-RapidAPI-Host": API_HOST,
      },
    })

    rateLimiter.recordRequest()

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()

    // Cache the successful response
    cache.set(cacheKey, data, cacheTTL)
    console.log(`[IRCTC API] Cached response for ${cacheKey} (TTL: ${cacheTTL}s)`)

    return data
  } catch (error) {
    console.error(`[IRCTC API] Error fetching ${endpoint}:`, error)
    throw error
  }
}

export class IRCTCService {
  // Search for stations by query (24 hour cache)
  static async searchStation(query: string): Promise<Station[]> {
    const cacheKey = `station_search_${query.toLowerCase()}`
    const data = await makeIRCTCRequest<IRCTCApiResponse<Station[]>>(
      `/api/v1/searchStation?query=${encodeURIComponent(query)}`,
      cacheKey,
      24 * 60 * 60, // 24 hours
    )
    return data.data || []
  }

  // Get trains between stations (6 hour cache)
  static async getTrainsBetweenStations(fromStationCode: string, toStationCode: string): Promise<Train[]> {
    const cacheKey = `trains_${fromStationCode}_${toStationCode}`
    const data = await makeIRCTCRequest<IRCTCApiResponse<Train[]>>(
      `/api/v3/trainBetweenStations?fromStationCode=${fromStationCode}&toStationCode=${toStationCode}`,
      cacheKey,
      6 * 60 * 60, // 6 hours
    )
    return data.data || []
  }

  // Get live train status (no cache - real-time data)
  static async getLiveTrainStatus(trainNo: string, startDay = 1): Promise<any> {
    const cacheKey = `live_status_${trainNo}_${startDay}`
    const data = await makeIRCTCRequest<IRCTCApiResponse<any>>(
      `/api/v1/liveTrainStatus?trainNo=${trainNo}&startDay=${startDay}`,
      cacheKey,
      60, // 1 minute cache for live data
    )
    return data.data
  }

  // Get train schedule (daily cache refresh)
  static async getTrainSchedule(trainNo: string): Promise<any> {
    const cacheKey = `schedule_${trainNo}`
    const data = await makeIRCTCRequest<IRCTCApiResponse<any>>(
      `/api/v1/getTrainSchedule?trainNo=${trainNo}`,
      cacheKey,
      24 * 60 * 60, // 24 hours
    )
    return data.data
  }

  // Check seat availability (1 hour cache)
  static async checkSeatAvailability(
    trainNo: string,
    fromStationCode: string,
    toStationCode: string,
    classType: string,
    quota = "GN",
  ): Promise<any> {
    const cacheKey = `availability_${trainNo}_${fromStationCode}_${toStationCode}_${classType}_${quota}`
    const data = await makeIRCTCRequest<IRCTCApiResponse<any>>(
      `/api/v2/checkSeatAvailability?classType=${classType}&fromStationCode=${fromStationCode}&quota=${quota}&toStationCode=${toStationCode}&trainNo=${trainNo}`,
      cacheKey,
      60 * 60, // 1 hour
    )
    return data.data
  }

  // Get train classes (daily cache)
  static async getTrainClasses(trainNo: string): Promise<any> {
    const cacheKey = `classes_${trainNo}`
    const data = await makeIRCTCRequest<IRCTCApiResponse<any>>(
      `/api/v1/getTrainClasses?trainNo=${trainNo}`,
      cacheKey,
      24 * 60 * 60, // 24 hours
    )
    return data.data
  }

  // Get fare information (weekly cache)
  static async getFare(trainNo: string, fromStationCode: string, toStationCode: string): Promise<any> {
    const cacheKey = `fare_${trainNo}_${fromStationCode}_${toStationCode}`
    const data = await makeIRCTCRequest<IRCTCApiResponse<any>>(
      `/api/v2/getFare?trainNo=${trainNo}&fromStationCode=${fromStationCode}&toStationCode=${toStationCode}`,
      cacheKey,
      7 * 24 * 60 * 60, // 7 days
    )
    return data.data
  }

  // Get trains by station (6 hour cache)
  static async getTrainsByStation(stationCode: string): Promise<any> {
    const cacheKey = `trains_by_station_${stationCode}`
    const data = await makeIRCTCRequest<IRCTCApiResponse<any>>(
      `/api/v3/getTrainsByStation?stationCode=${stationCode}`,
      cacheKey,
      6 * 60 * 60, // 6 hours
    )
    return data.data
  }

  // Get live station data (5 minute cache)
  static async getLiveStation(hours = 1): Promise<any> {
    const cacheKey = `live_station_${hours}`
    const data = await makeIRCTCRequest<IRCTCApiResponse<any>>(
      `/api/v3/getLiveStation?hours=${hours}`,
      cacheKey,
      5 * 60, // 5 minutes
    )
    return data.data
  }

  // Utility methods
  static getRateLimitStats() {
    return rateLimiter.getStats()
  }

  static getCacheStats() {
    return cache.getStats()
  }

  static clearCache() {
    cache.clear()
  }
}
