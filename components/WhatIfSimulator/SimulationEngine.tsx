"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, Square, RotateCcw, FastForward, Settings } from "lucide-react"

interface SimulationEngineProps {
  scenario: any
  onResultsGenerated: (results: any) => void
}

export default function SimulationEngine({ scenario, onResultsGenerated }: SimulationEngineProps) {
  const [simulationState, setSimulationState] = useState<"idle" | "running" | "paused" | "completed">("idle")
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState("09:00")
  const [speed, setSpeed] = useState(1)
  const [metrics, setMetrics] = useState({
    trainsProcessed: 0,
    delaysGenerated: 0,
    passengersAffected: 0,
    costImpact: 0,
  })

  useEffect(() => {
    if (simulationState === "completed" && scenario) {
      const results = {
        scenario: scenario,
        metrics: {
          trainsProcessed: 150,
          delaysGenerated: 23,
          passengersAffected: 8500,
          costImpact: 125000,
          averageDelay: 12.5,
          throughputReduction: 18.2,
          recoveryTime: 145,
        },
        timeline: generateTimelineData(),
        impactAnalysis: generateImpactAnalysis(),
      }
      onResultsGenerated(results)
    }
  }, [simulationState, scenario, onResultsGenerated])

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (simulationState === "running") {
      interval = setInterval(() => {
        setProgress((prev) => {
          const newProgress = Math.min(prev + speed * 2, 100)

          // Update metrics based on progress
          setMetrics({
            trainsProcessed: Math.floor((newProgress / 100) * 150),
            delaysGenerated: Math.floor((newProgress / 100) * 23),
            passengersAffected: Math.floor((newProgress / 100) * 8500),
            costImpact: Math.floor((newProgress / 100) * 125000),
          })

          // Update current time
          const startHour = 9
          const totalMinutes = (newProgress / 100) * 480 // 8 hours simulation
          const currentHour = startHour + Math.floor(totalMinutes / 60)
          const currentMinute = Math.floor(totalMinutes % 60)
          setCurrentTime(`${currentHour.toString().padStart(2, "0")}:${currentMinute.toString().padStart(2, "0")}`)

          if (newProgress >= 100) {
            setSimulationState("completed")
          }

          return newProgress
        })
      }, 100)
    }

    return () => clearInterval(interval)
  }, [simulationState, speed])

  const generateTimelineData = useCallback(() => {
    return Array.from({ length: 24 }, (_, i) => ({
      time: `${(9 + Math.floor(i / 3)).toString().padStart(2, "0")}:${((i % 3) * 20).toString().padStart(2, "0")}`,
      trains: Math.floor(Math.random() * 20) + 10,
      delays: Math.floor(Math.random() * 8),
      throughput: Math.floor(Math.random() * 30) + 70,
    }))
  }, [])

  const generateImpactAnalysis = useCallback(() => {
    return {
      sections: [
        { name: "North Corridor", impact: "High", delayIncrease: 25, throughputLoss: 15 },
        { name: "South Corridor", impact: "Medium", delayIncrease: 12, throughputLoss: 8 },
        { name: "Central Junction", impact: "Critical", delayIncrease: 45, throughputLoss: 30 },
      ],
      recommendations: [
        "Implement emergency rerouting through South Corridor",
        "Increase train frequency on unaffected routes",
        "Deploy additional staff for passenger management",
        "Activate backup power systems in Central Junction",
      ],
    }
  }, [])

  const startSimulation = () => {
    if (simulationState === "idle") {
      setProgress(0)
      setCurrentTime("09:00")
      setMetrics({ trainsProcessed: 0, delaysGenerated: 0, passengersAffected: 0, costImpact: 0 })
    }
    setSimulationState("running")
  }

  const pauseSimulation = () => {
    setSimulationState("paused")
  }

  const stopSimulation = () => {
    setSimulationState("idle")
    setProgress(0)
    setCurrentTime("09:00")
    setMetrics({ trainsProcessed: 0, delaysGenerated: 0, passengersAffected: 0, costImpact: 0 })
  }

  const resetSimulation = () => {
    stopSimulation()
  }

  if (!scenario) {
    return (
      <Card className="bg-gray-900 border-gray-800">
        <CardContent className="p-12 text-center">
          <Settings className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Scenario Selected</h3>
          <p className="text-gray-400">
            Please create or select a scenario from the Scenario Builder to run simulations.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-cyan-400">Simulation: {scenario.name}</CardTitle>
            <Badge
              className={
                simulationState === "running"
                  ? "bg-green-600 text-green-100"
                  : simulationState === "paused"
                    ? "bg-yellow-600 text-yellow-100"
                    : simulationState === "completed"
                      ? "bg-blue-600 text-blue-100"
                      : "bg-gray-600 text-gray-100"
              }
            >
              {simulationState.charAt(0).toUpperCase() + simulationState.slice(1)}
            </Badge>
          </div>
          <p className="text-gray-400 text-sm">{scenario.description}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                onClick={startSimulation}
                disabled={simulationState === "running"}
                className="bg-green-600 hover:bg-green-700"
              >
                <Play className="h-4 w-4 mr-2" />
                {simulationState === "idle" ? "Start" : "Resume"}
              </Button>

              <Button onClick={pauseSimulation} disabled={simulationState !== "running"} variant="outline">
                <Pause className="h-4 w-4 mr-2" />
                Pause
              </Button>

              <Button onClick={stopSimulation} disabled={simulationState === "idle"} variant="outline">
                <Square className="h-4 w-4 mr-2" />
                Stop
              </Button>

              <Button onClick={resetSimulation} variant="outline">
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">Speed:</span>
              <Button variant={speed === 1 ? "default" : "outline"} size="sm" onClick={() => setSpeed(1)}>
                1x
              </Button>
              <Button variant={speed === 2 ? "default" : "outline"} size="sm" onClick={() => setSpeed(2)}>
                2x
              </Button>
              <Button variant={speed === 4 ? "default" : "outline"} size="sm" onClick={() => setSpeed(4)}>
                <FastForward className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Simulation Progress</span>
              <span className="text-white">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Current Time: {currentTime}</span>
              <span>End Time: 17:00</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-cyan-400">{metrics.trainsProcessed}</div>
            <div className="text-sm text-gray-400">Trains Processed</div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-400">{metrics.delaysGenerated}</div>
            <div className="text-sm text-gray-400">Delays Generated</div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-red-400">{metrics.passengersAffected.toLocaleString()}</div>
            <div className="text-sm text-gray-400">Passengers Affected</div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-orange-400">₹{metrics.costImpact.toLocaleString()}</div>
            <div className="text-sm text-gray-400">Cost Impact</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">Scenario Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {scenario.events?.map((event: any, index: number) => (
              <div
                key={event.id}
                className="flex items-center justify-between p-3 bg-gray-800/50 rounded border border-gray-700"
              >
                <div>
                  <h4 className="font-medium text-white">{event.category}</h4>
                  <p className="text-sm text-gray-400">{event.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-cyan-400">{event.startTime}</div>
                  <div className="text-xs text-gray-500">{event.duration}min</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
