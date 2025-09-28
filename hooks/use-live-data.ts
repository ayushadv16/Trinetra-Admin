"use client"

import { useState, useEffect, useCallback } from "react"

interface LiveMetrics {
  trainCount: number
  activeRoutes: number
  avgSpeed: number
  onTimePerformance: number
  passengerLoad: number
  systemHealth: number
  powerConsumption: number
  weatherConditions: string
  emergencyAlerts: number
  maintenanceAlerts: number
}

interface TrainData {
  id: string
  route: string
  currentLocation: string
  speed: number
  capacity: number
  occupancy: number
  status: "on_time" | "delayed" | "maintenance" | "emergency"
  nextStation: string
  eta: string
}

interface NetworkStatus {
  section: string
  status: "operational" | "degraded" | "offline"
  throughput: number
  incidents: number
  lastUpdate: string
}

export function useLiveData() {
  const [metrics, setMetrics] = useState<LiveMetrics>({
    trainCount: 45,
    activeRoutes: 12,
    avgSpeed: 65,
    onTimePerformance: 94.2,
    passengerLoad: 78,
    systemHealth: 96,
    powerConsumption: 2.4,
    weatherConditions: "Clear",
    emergencyAlerts: 2,
    maintenanceAlerts: 1,
  })

  const [trains, setTrains] = useState<TrainData[]>([
    {
      id: "T001",
      route: "North Express",
      currentLocation: "Central Junction",
      speed: 72,
      capacity: 800,
      occupancy: 650,
      status: "on_time",
      nextStation: "North Terminal",
      eta: "14:25",
    },
    {
      id: "T002",
      route: "South Local",
      currentLocation: "South Corridor",
      speed: 45,
      capacity: 600,
      occupancy: 420,
      status: "delayed",
      nextStation: "South Plaza",
      eta: "14:32",
    },
  ])

  const [networkStatus, setNetworkStatus] = useState<NetworkStatus[]>([
    {
      section: "North Corridor",
      status: "operational",
      throughput: 95,
      incidents: 0,
      lastUpdate: new Date().toISOString(),
    },
    {
      section: "South Corridor",
      status: "degraded",
      throughput: 78,
      incidents: 1,
      lastUpdate: new Date().toISOString(),
    },
    {
      section: "Central Junction",
      status: "operational",
      throughput: 92,
      incidents: 0,
      lastUpdate: new Date().toISOString(),
    },
  ])

  const [isConnected, setIsConnected] = useState(true)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        ...prev,
        trainCount: prev.trainCount + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 3),
        avgSpeed: Math.max(45, Math.min(85, prev.avgSpeed + (Math.random() - 0.5) * 10)),
        onTimePerformance: Math.max(85, Math.min(99, prev.onTimePerformance + (Math.random() - 0.5) * 2)),
        passengerLoad: Math.max(60, Math.min(95, prev.passengerLoad + (Math.random() - 0.5) * 5)),
        systemHealth: Math.max(90, Math.min(100, prev.systemHealth + (Math.random() - 0.5) * 1)),
        powerConsumption: Math.max(1.8, Math.min(3.2, prev.powerConsumption + (Math.random() - 0.5) * 0.2)),
      }))

      setTrains((prev) =>
        prev.map((train) => ({
          ...train,
          speed: Math.max(0, Math.min(90, train.speed + (Math.random() - 0.5) * 15)),
          occupancy: Math.max(0, Math.min(train.capacity, train.occupancy + (Math.random() - 0.5) * 50)),
        })),
      )

      setNetworkStatus((prev) =>
        prev.map((section) => ({
          ...section,
          throughput: Math.max(60, Math.min(100, section.throughput + (Math.random() - 0.5) * 8)),
          lastUpdate: new Date().toISOString(),
        })),
      )

      setLastUpdate(new Date())
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const refreshData = useCallback(() => {
    console.log("[v0] Refreshing live data...")
    setLastUpdate(new Date())
  }, [])

  const toggleConnection = useCallback(() => {
    setIsConnected((prev) => !prev)
    console.log(`[v0] Connection ${isConnected ? "disconnected" : "connected"}`)
  }, [isConnected])

  return {
    metrics,
    trains,
    networkStatus,
    isConnected,
    lastUpdate,
    refreshData,
    toggleConnection,
  }
}
