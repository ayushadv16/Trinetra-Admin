"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { AlertTriangle, StopCircle, Siren, Zap, Clock, MapPin } from "lucide-react"

interface EmergencyAlert {
  id: string
  type: "collision_risk" | "equipment_failure" | "weather_emergency"
  severity: "low" | "medium" | "high" | "critical"
  location: string
  description: string
  timestamp: string
  status: "active" | "acknowledged" | "resolved"
}

export function EmergencyControls() {
  const [showEmergencyDialog, setShowEmergencyDialog] = useState(false)
  const [emergencyReason, setEmergencyReason] = useState("")
  const [emergencyScope, setEmergencyScope] = useState("")
  const [isEmergencyActive, setIsEmergencyActive] = useState(false)

  const [alerts, setAlerts] = useState<EmergencyAlert[]>([
    {
      id: "1",
      type: "collision_risk",
      severity: "high",
      location: "Central Junction - Track 3",
      description: "Two trains approaching same signal block",
      timestamp: "2024-01-15T10:30:00Z",
      status: "active",
    },
    {
      id: "2",
      type: "equipment_failure",
      severity: "medium",
      location: "North Corridor - Signal NK-45",
      description: "Signal malfunction detected",
      timestamp: "2024-01-15T09:15:00Z",
      status: "acknowledged",
    },
    {
      id: "3",
      type: "weather_emergency",
      severity: "low",
      location: "South Corridor",
      description: "Heavy fog reducing visibility",
      timestamp: "2024-01-15T08:45:00Z",
      status: "active",
    },
  ])

  const acknowledgeAlert = (alertId: string) => {
    setAlerts(alerts.map((alert) => (alert.id === alertId ? { ...alert, status: "acknowledged" as const } : alert)))
    console.log(`[v0] Alert ${alertId} acknowledged`)
  }

  const resolveAlert = (alertId: string) => {
    setAlerts(alerts.map((alert) => (alert.id === alertId ? { ...alert, status: "resolved" as const } : alert)))
    console.log(`[v0] Alert ${alertId} resolved`)
  }

  const handleEmergencyStop = () => {
    if (isEmergencyActive) {
      // Deactivate emergency
      setIsEmergencyActive(false)
      console.log("Emergency stop deactivated")
    } else {
      // Show confirmation dialog
      setShowEmergencyDialog(true)
    }
  }

  const confirmEmergencyStop = () => {
    setIsEmergencyActive(true)
    setShowEmergencyDialog(false)
    console.log("Emergency stop activated:", { scope: emergencyScope, reason: emergencyReason })
    // Here you would trigger the actual emergency stop
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "high":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30"
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "low":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "collision_risk":
        return <AlertTriangle className="h-4 w-4" />
      case "equipment_failure":
        return <Zap className="h-4 w-4" />
      case "weather_emergency":
        return <Siren className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Emergency Stop Section */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Emergency Stop Control</h3>
            <p className="text-muted-foreground">System-wide or section-specific emergency stop</p>
          </div>
          <div
            className={`px-3 py-1 rounded-lg ${isEmergencyActive ? "bg-red-500/20 border border-red-500/30" : "bg-green-500/20 border border-green-500/30"}`}
          >
            <span className={`text-sm font-medium ${isEmergencyActive ? "text-red-400" : "text-green-400"}`}>
              {isEmergencyActive ? "EMERGENCY ACTIVE" : "NORMAL OPERATION"}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <button
            onClick={handleEmergencyStop}
            className={`w-32 h-32 rounded-full border-4 font-bold text-lg transition-all duration-200 ${
              isEmergencyActive
                ? "bg-green-500 border-green-400 text-white hover:bg-green-600 shadow-lg shadow-green-500/30"
                : "bg-red-500 border-red-400 text-white hover:bg-red-600 emergency-pulse shadow-lg shadow-red-500/30"
            }`}
          >
            <div className="flex flex-col items-center">
              <StopCircle className="h-8 w-8 mb-1" />
              {isEmergencyActive ? "RESET" : "EMERGENCY\nSTOP"}
            </div>
          </button>
        </div>

        {isEmergencyActive && (
          <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
            <div className="flex items-center space-x-2 text-red-400">
              <AlertTriangle className="h-5 w-5" />
              <span className="font-semibold">Emergency Stop Active</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              All train movements have been halted. Click RESET to resume normal operations.
            </p>
          </div>
        )}
      </Card>

      {/* Active Alerts */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-foreground">Emergency Alerts</h3>
          <Badge variant="outline" className="text-red-400 border-red-500/30">
            {alerts.filter((alert) => alert.status === "active").length} Active
          </Badge>
        </div>

        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border ${getSeverityColor(alert.severity)} ${
                alert.status === "active" ? "ring-1 ring-current" : "opacity-60"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="mt-0.5">{getAlertIcon(alert.type)}</div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-semibold capitalize">{alert.type.replace("_", " ")}</span>
                      <Badge variant="outline" className={`text-xs ${getSeverityColor(alert.severity)}`}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{alert.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{new Date(alert.timestamp).toLocaleTimeString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2">
                  {alert.status === "active" && (
                    <>
                      <Button size="sm" variant="outline" onClick={() => acknowledgeAlert(alert.id)}>
                        Acknowledge
                      </Button>
                      <Button size="sm" variant="default" onClick={() => resolveAlert(alert.id)}>
                        Resolve
                      </Button>
                    </>
                  )}
                  {alert.status === "acknowledged" && (
                    <Button size="sm" variant="default" onClick={() => resolveAlert(alert.id)}>
                      Resolve
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Emergency Stop Confirmation Dialog */}
      <Dialog open={showEmergencyDialog} onOpenChange={setShowEmergencyDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2 text-red-400">
              <AlertTriangle className="h-5 w-5" />
              <span>Confirm Emergency Stop</span>
            </DialogTitle>
            <DialogDescription>
              This action will immediately halt all train movements. Please specify the scope and reason.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Scope</label>
              <Select value={emergencyScope} onValueChange={setEmergencyScope}>
                <SelectTrigger>
                  <SelectValue placeholder="Select emergency scope" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="system_wide">System Wide</SelectItem>
                  <SelectItem value="north_corridor">North Corridor</SelectItem>
                  <SelectItem value="south_corridor">South Corridor</SelectItem>
                  <SelectItem value="central_junction">Central Junction</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Reason</label>
              <Textarea
                placeholder="Describe the emergency situation..."
                value={emergencyReason}
                onChange={(e) => setEmergencyReason(e.target.value)}
                className="min-h-[80px]"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEmergencyDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmEmergencyStop} disabled={!emergencyScope || !emergencyReason}>
              Activate Emergency Stop
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
