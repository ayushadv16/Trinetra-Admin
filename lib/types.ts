// Railway Control System Type Definitions

export interface Station {
  code: string
  name: string
  latitude?: number
  longitude?: number
}

export interface Train {
  trainId: string
  trainName: string
  trainType: "express" | "local" | "freight" | "suburban"
  departureStation: string
  destinationStation: string
  departureTime: string
  arrivalTime: string
  route: Station[]
  platform?: string
  currentStatus: "on_time" | "delayed" | "cancelled" | "diverted"
  delayMinutes: number
  passengerLoad: number
  lastUpdated: string
}

export interface SignalState {
  signalId: string
  stationCode: string
  currentState: "red" | "yellow" | "green"
  nextScheduledChange?: string
  isManualOverride: boolean
  lastUpdated: string
}

export interface SectionStatus {
  sectionId: string
  name: string
  activeTrains: number
  signalStates: SignalState[]
  currentDelays: number
  throughput: number
  status: "operational" | "warning" | "critical" | "offline"
  lastUpdated: string
}

export interface AIDecision {
  decisionId: string
  timestamp: string
  algorithm: string
  inputParameters: Record<string, any>
  recommendation: string
  confidenceScore: number
  expectedImpact: string
  status: "pending" | "approved" | "rejected" | "executed"
}

export interface KPIMetrics {
  throughput: {
    trainsPerHour: number
    byType: Record<string, number>
  }
  punctuality: {
    onTimePerformance: number
    averageDelay: number
  }
  capacity: {
    trackUtilization: number
    platformUtilization: number
  }
  timestamp: string
}

export interface IRCTCApiResponse<T> {
  status: boolean
  message: string
  data: T
  timestamp: string
}

export interface CacheEntry<T> {
  data: T
  timestamp: number
  expiresAt: number
}
