"use client"

import { useState, useEffect } from "react"
import { aiEngine, type AIRecommendation, type AIMetrics, type NetworkState } from "@/lib/ai-engine"

export function useAIRecommendations() {
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = aiEngine.subscribe((newRecommendations) => {
      setRecommendations(newRecommendations)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const approveRecommendation = (id: string) => {
    aiEngine.approveRecommendation(id)
  }

  const rejectRecommendation = (id: string, reason?: string) => {
    aiEngine.rejectRecommendation(id, reason)
  }

  const scheduleRecommendation = (id: string, scheduledFor: Date) => {
    aiEngine.scheduleRecommendation(id, scheduledFor)
  }

  return {
    recommendations,
    loading,
    approveRecommendation,
    rejectRecommendation,
    scheduleRecommendation,
  }
}

export function useAIMetrics() {
  const [metrics, setMetrics] = useState<AIMetrics>({
    totalRecommendations: 0,
    successRate: 0,
    averageConfidence: 0,
    executionTime: 0,
    costSavings: 0,
    delayReduction: 0,
  })

  useEffect(() => {
    const unsubscribe = aiEngine.subscribeToMetrics(setMetrics)
    return unsubscribe
  }, [])

  return metrics
}

export function useNetworkState() {
  const [networkState, setNetworkState] = useState<NetworkState | null>(null)

  useEffect(() => {
    const unsubscribe = aiEngine.subscribeToNetwork(setNetworkState)
    return unsubscribe
  }, [])

  return networkState
}
