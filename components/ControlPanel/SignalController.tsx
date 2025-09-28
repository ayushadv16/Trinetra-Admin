"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Radio, Circle, Settings, Zap } from "lucide-react"
import type { SignalState } from "@/lib/types"

export function SignalController() {
  const [signals, setSignals] = useState<SignalState[]>([
    {
      signalId: "NK-01",
      stationCode: "NDLS",
      currentState: "green",
      nextScheduledChange: "2024-01-15T11:15:00Z",
      isManualOverride: false,
      lastUpdated: "2024-01-15T10:30:00Z",
    },
    {
      signalId: "NK-02",
      stationCode: "NDLS",
      currentState: "red",
      nextScheduledChange: "2024-01-15T11:05:00Z",
      isManualOverride: false,
      lastUpdated: "2024-01-15T10:28:00Z",
    },
    {
      signalId: "SK-15",
      stationCode: "BVI",
      currentState: "yellow",
      nextScheduledChange: "2024-01-15T11:10:00Z",
      isManualOverride: true,
      lastUpdated: "2024-01-15T10:25:00Z",
    },
    {
      signalId: "CJ-08",
      stationCode: "ST",
      currentState: "green",
      isManualOverride: false,
      lastUpdated: "2024-01-15T10:32:00Z",
    },
    {
      signalId: "CJ-09",
      stationCode: "ST",
      currentState: "red",
      isManualOverride: false,
      lastUpdated: "2024-01-15T10:30:00Z",
    },
    {
      signalId: "SK-16",
      stationCode: "BVI",
      currentState: "green",
      isManualOverride: false,
      lastUpdated: "2024-01-15T10:29:00Z",
    },
  ])

  const [autoMode, setAutoMode] = useState(true)

  const getSignalColor = (state: string) => {
    switch (state) {
      case "red":
        return "text-red-500"
      case "yellow":
        return "text-yellow-500"
      case "green":
        return "text-green-500"
      default:
        return "text-gray-500"
    }
  }

  const getSignalBgColor = (state: string) => {
    switch (state) {
      case "red":
        return "bg-red-500/20 border-red-500/30"
      case "yellow":
        return "bg-yellow-500/20 border-yellow-500/30"
      case "green":
        return "bg-green-500/20 border-green-500/30"
      default:
        return "bg-gray-500/20 border-gray-500/30"
    }
  }

  const toggleSignal = (signalId: string) => {
    setSignals((prev) =>
      prev.map((signal) => {
        if (signal.signalId === signalId) {
          let newState: "red" | "yellow" | "green"
          switch (signal.currentState) {
            case "red":
              newState = "yellow"
              break
            case "yellow":
              newState = "green"
              break
            case "green":
              newState = "red"
              break
            default:
              newState = "red"
          }

          return {
            ...signal,
            currentState: newState,
            isManualOverride: true,
            lastUpdated: new Date().toISOString(),
          }
        }
        return signal
      }),
    )
  }

  const resetSignal = (signalId: string) => {
    setSignals((prev) =>
      prev.map((signal) => {
        if (signal.signalId === signalId) {
          return {
            ...signal,
            isManualOverride: false,
            lastUpdated: new Date().toISOString(),
          }
        }
        return signal
      }),
    )
  }

  const groupedSignals = signals.reduce(
    (acc, signal) => {
      if (!acc[signal.stationCode]) {
        acc[signal.stationCode] = []
      }
      acc[signal.stationCode].push(signal)
      return acc
    },
    {} as Record<string, SignalState[]>,
  )

  return (
    <div className="space-y-6">
      {/* Control Header */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Signal Control System</h3>
            <p className="text-muted-foreground">Manual signal control and monitoring</p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Auto Mode</span>
              <Switch checked={autoMode} onCheckedChange={setAutoMode} />
            </div>

            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-yellow-400 border-yellow-500/30">
                {signals.filter((s) => s.isManualOverride).length} Manual Overrides
              </Badge>
            </div>
          </div>
        </div>

        {!autoMode && (
          <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
            <div className="flex items-center space-x-2 text-yellow-400">
              <Zap className="h-4 w-4" />
              <span className="text-sm font-medium">Manual Mode Active</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              AI signal optimization is disabled. All signals are under manual control.
            </p>
          </div>
        )}
      </Card>

      {/* Signal Grid by Station */}
      <div className="grid gap-6">
        {Object.entries(groupedSignals).map(([stationCode, stationSignals]) => (
          <Card key={stationCode} className="p-6 railway-glow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Radio className="h-5 w-5 text-primary" />
                <h4 className="text-lg font-semibold text-foreground">Station {stationCode}</h4>
              </div>
              <Badge variant="outline">{stationSignals.length} Signals</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {stationSignals.map((signal) => (
                <div
                  key={signal.signalId}
                  className={`p-4 rounded-lg border signal-indicator ${getSignalBgColor(signal.currentState)}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Circle className={`h-6 w-6 fill-current ${getSignalColor(signal.currentState)}`} />
                      <span className="font-semibold text-foreground">{signal.signalId}</span>
                    </div>

                    {signal.isManualOverride && (
                      <Badge variant="outline" className="text-xs text-orange-400 border-orange-500/30">
                        Manual
                      </Badge>
                    )}
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">State:</span>
                      <span className={`font-medium capitalize ${getSignalColor(signal.currentState)}`}>
                        {signal.currentState}
                      </span>
                    </div>

                    {signal.nextScheduledChange && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Next Change:</span>
                        <span className="text-foreground">
                          {new Date(signal.nextScheduledChange).toLocaleTimeString()}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Updated:</span>
                      <span className="text-foreground">{new Date(signal.lastUpdated).toLocaleTimeString()}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => toggleSignal(signal.signalId)}
                      disabled={autoMode && !signal.isManualOverride}
                      className="flex-1"
                    >
                      Toggle
                    </Button>

                    {signal.isManualOverride && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => resetSignal(signal.signalId)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <Settings className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Signal Legend */}
      <Card className="p-4 railway-glow">
        <h4 className="text-sm font-semibold text-foreground mb-3">Signal States</h4>
        <div className="flex space-x-6">
          <div className="flex items-center space-x-2">
            <Circle className="h-4 w-4 fill-current text-red-500" />
            <span className="text-sm text-muted-foreground">Stop - Trains must halt</span>
          </div>
          <div className="flex items-center space-x-2">
            <Circle className="h-4 w-4 fill-current text-yellow-500" />
            <span className="text-sm text-muted-foreground">Caution - Proceed with care</span>
          </div>
          <div className="flex items-center space-x-2">
            <Circle className="h-4 w-4 fill-current text-green-500" />
            <span className="text-sm text-muted-foreground">Clear - Normal speed</span>
          </div>
        </div>
      </Card>
    </div>
  )
}
