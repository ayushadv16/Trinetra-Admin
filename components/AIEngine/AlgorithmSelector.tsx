"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Settings, Brain, Zap, TrendingUp, Clock, Target } from "lucide-react"

interface Algorithm {
  id: string
  name: string
  description: string
  type: "optimization" | "scoring" | "lookahead" | "constraint"
  enabled: boolean
  priority: number
  parameters: Record<string, any>
  performance: {
    accuracy: number
    speed: number
    resourceUsage: number
  }
}

export function AlgorithmSelector() {
  const [algorithms, setAlgorithms] = useState<Algorithm[]>([
    {
      id: "rolling_horizon_cpsat",
      name: "Rolling Horizon CP-SAT",
      description: "Google OR-Tools constraint programming solver with 30-minute sliding window optimization",
      type: "constraint",
      enabled: true,
      priority: 1,
      parameters: {
        timeWindow: 30,
        maxSolverTime: 10,
        optimizationGap: 0.01,
      },
      performance: {
        accuracy: 94,
        speed: 78,
        resourceUsage: 85,
      },
    },
    {
      id: "criticality_scoring",
      name: "Criticality Scoring",
      description: "Dynamic priority scoring based on passenger count, connection dependencies, and delay propagation",
      type: "scoring",
      enabled: true,
      priority: 2,
      parameters: {
        passengerWeight: 0.4,
        connectionWeight: 0.35,
        delayWeight: 0.25,
      },
      performance: {
        accuracy: 89,
        speed: 95,
        resourceUsage: 45,
      },
    },
    {
      id: "greedy_lookahead",
      name: "Greedy Lookahead",
      description: "15-minute horizon greedy algorithm with 3-level decision tree depth",
      type: "lookahead",
      enabled: true,
      priority: 3,
      parameters: {
        horizon: 15,
        decisionDepth: 3,
        greedyFactor: 0.8,
      },
      performance: {
        accuracy: 82,
        speed: 98,
        resourceUsage: 35,
      },
    },
    {
      id: "maximum_delay_impact",
      name: "Maximum Delay Impact",
      description: "Cascade analysis and downstream effect calculation for delay minimization",
      type: "optimization",
      enabled: false,
      priority: 4,
      parameters: {
        cascadeDepth: 5,
        impactThreshold: 0.1,
        networkAnalysis: true,
      },
      performance: {
        accuracy: 91,
        speed: 65,
        resourceUsage: 70,
      },
    },
  ])

  const toggleAlgorithm = (id: string) => {
    setAlgorithms((prev) => prev.map((algo) => (algo.id === id ? { ...algo, enabled: !algo.enabled } : algo)))
  }

  const updatePriority = (id: string, priority: number) => {
    setAlgorithms((prev) => prev.map((algo) => (algo.id === id ? { ...algo, priority } : algo)))
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "optimization":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "scoring":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "lookahead":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30"
      case "constraint":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "optimization":
        return <TrendingUp className="h-4 w-4" />
      case "scoring":
        return <Target className="h-4 w-4" />
      case "lookahead":
        return <Clock className="h-4 w-4" />
      case "constraint":
        return <Zap className="h-4 w-4" />
      default:
        return <Brain className="h-4 w-4" />
    }
  }

  const getPerformanceColor = (value: number) => {
    if (value >= 90) return "text-green-400"
    if (value >= 70) return "text-yellow-400"
    return "text-red-400"
  }

  return (
    <div className="space-y-6">
      {/* Algorithm Overview */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Algorithm Configuration</h3>
            <p className="text-muted-foreground">Configure and prioritize AI optimization algorithms</p>
          </div>

          <div className="flex items-center space-x-4">
            <Badge variant="outline" className="text-green-400 border-green-500/30">
              {algorithms.filter((a) => a.enabled).length} Active
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="text-sm text-muted-foreground mb-1">Average Accuracy</div>
            <div className="text-2xl font-bold text-foreground">
              {Math.round(
                algorithms.filter((a) => a.enabled).reduce((sum, a) => sum + a.performance.accuracy, 0) /
                  algorithms.filter((a) => a.enabled).length,
              )}
              %
            </div>
          </div>

          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="text-sm text-muted-foreground mb-1">Average Speed</div>
            <div className="text-2xl font-bold text-foreground">
              {Math.round(
                algorithms.filter((a) => a.enabled).reduce((sum, a) => sum + a.performance.speed, 0) /
                  algorithms.filter((a) => a.enabled).length,
              )}
              %
            </div>
          </div>

          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="text-sm text-muted-foreground mb-1">Resource Usage</div>
            <div className="text-2xl font-bold text-foreground">
              {Math.round(
                algorithms.filter((a) => a.enabled).reduce((sum, a) => sum + a.performance.resourceUsage, 0) /
                  algorithms.filter((a) => a.enabled).length,
              )}
              %
            </div>
          </div>
        </div>
      </Card>

      {/* Algorithm Cards */}
      <div className="space-y-4">
        {algorithms
          .sort((a, b) => a.priority - b.priority)
          .map((algorithm) => (
            <Card key={algorithm.id} className={`p-6 railway-glow ${algorithm.enabled ? "" : "opacity-60"}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3 flex-1">
                  <div className="mt-1">{getTypeIcon(algorithm.type)}</div>

                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-foreground">{algorithm.name}</h4>
                      <Badge variant="outline" className={`text-xs ${getTypeColor(algorithm.type)}`}>
                        {algorithm.type.toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        Priority {algorithm.priority}
                      </Badge>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4">{algorithm.description}</p>

                    {/* Performance Metrics */}
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">Accuracy</span>
                          <span
                            className={`text-xs font-medium ${getPerformanceColor(algorithm.performance.accuracy)}`}
                          >
                            {algorithm.performance.accuracy}%
                          </span>
                        </div>
                        <div className="w-full bg-muted/30 rounded-full h-1.5">
                          <div
                            className="bg-primary h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${algorithm.performance.accuracy}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">Speed</span>
                          <span className={`text-xs font-medium ${getPerformanceColor(algorithm.performance.speed)}`}>
                            {algorithm.performance.speed}%
                          </span>
                        </div>
                        <div className="w-full bg-muted/30 rounded-full h-1.5">
                          <div
                            className="bg-green-500 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${algorithm.performance.speed}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">Resource Usage</span>
                          <span
                            className={`text-xs font-medium ${getPerformanceColor(100 - algorithm.performance.resourceUsage)}`}
                          >
                            {algorithm.performance.resourceUsage}%
                          </span>
                        </div>
                        <div className="w-full bg-muted/30 rounded-full h-1.5">
                          <div
                            className="bg-yellow-500 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${algorithm.performance.resourceUsage}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Parameters */}
                    <div className="bg-muted/20 rounded-lg p-3">
                      <h5 className="text-sm font-medium text-foreground mb-2">Parameters</h5>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                        {Object.entries(algorithm.parameters).map(([key, value]) => (
                          <div key={key} className="flex flex-col">
                            <span className="text-muted-foreground capitalize mb-1">
                              {key.replace(/([A-Z])/g, " $1").toLowerCase()}
                            </span>
                            <span className="text-foreground font-medium">{String(value)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">Enabled</span>
                    <Switch checked={algorithm.enabled} onCheckedChange={() => toggleAlgorithm(algorithm.id)} />
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">Priority</span>
                    <div className="w-24">
                      <Slider
                        value={[algorithm.priority]}
                        onValueChange={([value]) => updatePriority(algorithm.id, value)}
                        max={10}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                    </div>
                    <span className="text-sm text-foreground font-medium w-6">{algorithm.priority}</span>
                  </div>
                </div>

                <Button size="sm" variant="outline">
                  <Settings className="h-4 w-4 mr-2" />
                  Configure
                </Button>
              </div>
            </Card>
          ))}
      </div>
    </div>
  )
}
