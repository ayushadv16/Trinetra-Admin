"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Zap, User, Clock, CheckCircle } from "lucide-react"

interface Override {
  id: string
  timestamp: string
  originalDecision: string
  overrideAction: string
  reason: string
  category: string
  user: string
  impact: string
  status: "pending" | "approved" | "executed"
}

export function OverrideInterface() {
  const [overrides] = useState<Override[]>([
    {
      id: "override_001",
      timestamp: "2024-01-15T10:30:00Z",
      originalDecision: "Reroute Train NK-2847 via alternate track",
      overrideAction: "Maintain original route with speed restriction",
      reason: "Track maintenance crew still working on alternate route",
      category: "maintenance_requirement",
      user: "supervisor_001",
      impact: "Slight delay increase but maintains safety margins",
      status: "executed",
    },
    {
      id: "override_002",
      timestamp: "2024-01-15T10:25:00Z",
      originalDecision: "Delay Train CJ-9876 by 5 minutes",
      overrideAction: "Prioritize immediate departure",
      reason: "VIP passenger with critical connection",
      category: "passenger_service",
      user: "operator_003",
      impact: "Maintained connection, minimal network impact",
      status: "approved",
    },
    {
      id: "override_003",
      timestamp: "2024-01-15T10:20:00Z",
      originalDecision: "Extend platform dwell time by 30 seconds",
      overrideAction: "Reduce dwell time to standard 45 seconds",
      reason: "Platform congestion cleared faster than expected",
      category: "operational_priority",
      user: "operator_001",
      impact: "Improved schedule adherence by 2 minutes",
      status: "pending",
    },
  ])

  const [newOverride, setNewOverride] = useState({
    category: "",
    reason: "",
    action: "",
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "approved":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "executed":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "safety_concern":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "maintenance_requirement":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30"
      case "passenger_service":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "operational_priority":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const handleSubmitOverride = () => {
    console.log("Submitting override:", newOverride)
    // Reset form
    setNewOverride({ category: "", reason: "", action: "" })
  }

  return (
    <div className="space-y-6">
      {/* Override Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <Zap className="h-4 w-4 text-yellow-400" />
            <span className="text-sm text-muted-foreground">Total Overrides</span>
          </div>
          <div className="text-2xl font-bold text-foreground">{overrides.length}</div>
          <div className="text-xs text-muted-foreground">Last 24 hours</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="h-4 w-4 text-green-400" />
            <span className="text-sm text-muted-foreground">Success Rate</span>
          </div>
          <div className="text-2xl font-bold text-green-400">94%</div>
          <div className="text-xs text-muted-foreground">Positive outcomes</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-muted-foreground">Avg Response</span>
          </div>
          <div className="text-2xl font-bold text-blue-400">3.2m</div>
          <div className="text-xs text-muted-foreground">Time to approval</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <User className="h-4 w-4 text-purple-400" />
            <span className="text-sm text-muted-foreground">Active Users</span>
          </div>
          <div className="text-2xl font-bold text-purple-400">5</div>
          <div className="text-xs text-muted-foreground">Authorized operators</div>
        </Card>
      </div>

      {/* New Override Form */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center space-x-2 mb-4">
          <Zap className="h-5 w-5 text-yellow-400" />
          <h3 className="text-lg font-semibold text-foreground">Create Override</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Override Category</label>
            <Select
              value={newOverride.category}
              onValueChange={(value) => setNewOverride({ ...newOverride, category: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="safety_concern">Safety Concern</SelectItem>
                <SelectItem value="operational_priority">Operational Priority</SelectItem>
                <SelectItem value="maintenance_requirement">Maintenance Requirement</SelectItem>
                <SelectItem value="passenger_service">Passenger Service</SelectItem>
                <SelectItem value="external_constraint">External Constraint</SelectItem>
                <SelectItem value="system_limitation">System Limitation</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Override Action</label>
            <Textarea
              placeholder="Describe the override action..."
              value={newOverride.action}
              onChange={(e) => setNewOverride({ ...newOverride, action: e.target.value })}
              className="min-h-[40px]"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="text-sm font-medium text-foreground mb-2 block">Detailed Reasoning</label>
          <Textarea
            placeholder="Provide detailed reasoning for the override..."
            value={newOverride.reason}
            onChange={(e) => setNewOverride({ ...newOverride, reason: e.target.value })}
            className="min-h-[80px]"
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Override will be logged and require supervisor approval for critical decisions.
          </div>
          <Button
            onClick={handleSubmitOverride}
            disabled={!newOverride.category || !newOverride.reason || !newOverride.action}
          >
            Submit Override
          </Button>
        </div>
      </Card>

      {/* Override History */}
      <Card className="p-6 railway-glow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Overrides</h3>

        <div className="space-y-4">
          {overrides.map((override) => (
            <div key={override.id} className="p-4 border border-border rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start space-x-3 flex-1">
                  <div className="mt-1">
                    <Zap className="h-4 w-4 text-yellow-400" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-medium text-foreground">Override Action</span>
                      <Badge variant="outline" className={`text-xs ${getCategoryColor(override.category)}`}>
                        {override.category.replace("_", " ").toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className={`text-xs ${getStatusColor(override.status)}`}>
                        {override.status.toUpperCase()}
                      </Badge>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Original Decision: </span>
                        <span className="text-foreground">{override.originalDecision}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Override Action: </span>
                        <span className="text-foreground">{override.overrideAction}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Reason: </span>
                        <span className="text-foreground">{override.reason}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Impact: </span>
                        <span className="text-foreground">{override.impact}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 mt-3 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <User className="h-3 w-3" />
                        <span>{override.user}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{new Date(override.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {override.status === "pending" && (
                <div className="flex space-x-2 pt-3 border-t border-border">
                  <Button size="sm" variant="default">
                    Approve
                  </Button>
                  <Button size="sm" variant="outline">
                    Request Changes
                  </Button>
                  <Button size="sm" variant="destructive">
                    Reject
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
