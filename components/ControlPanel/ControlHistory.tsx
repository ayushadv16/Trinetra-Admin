"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { History, User, Brain, AlertTriangle, Settings, Search, Download } from "lucide-react"

interface ControlAction {
  id: string
  timestamp: string
  type: "ai_decision" | "manual_override" | "emergency_stop" | "signal_change" | "system_action"
  user?: string
  action: string
  details: string
  result: "success" | "failed" | "pending"
  impact?: string
}

export function ControlHistory() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterResult, setFilterResult] = useState("all")

  const [actions] = useState<ControlAction[]>([
    {
      id: "1",
      timestamp: "2024-01-15T10:30:00Z",
      type: "manual_override",
      user: "operator_001",
      action: "Signal Override",
      details: "Manually changed signal NK-01 from red to green",
      result: "success",
      impact: "Reduced delay by 2 minutes for Train NK-2847",
    },
    {
      id: "2",
      timestamp: "2024-01-15T10:28:00Z",
      type: "ai_decision",
      action: "Route Optimization",
      details: "AI recommended rerouting Train SK-1234 via alternate track",
      result: "success",
      impact: "Improved overall throughput by 8%",
    },
    {
      id: "3",
      timestamp: "2024-01-15T10:25:00Z",
      type: "emergency_stop",
      user: "supervisor_002",
      action: "Emergency Stop Activated",
      details: "System-wide emergency stop due to track obstruction",
      result: "success",
      impact: "Prevented potential collision, 15 trains affected",
    },
    {
      id: "4",
      timestamp: "2024-01-15T10:20:00Z",
      type: "system_action",
      action: "Automatic Signal Change",
      details: "Signal CJ-08 automatically changed to yellow due to approaching train",
      result: "success",
    },
    {
      id: "5",
      timestamp: "2024-01-15T10:15:00Z",
      type: "manual_override",
      user: "operator_003",
      action: "AI Decision Rejected",
      details: "Rejected AI recommendation to delay Train CJ-9876",
      result: "success",
      impact: "Maintained schedule for 280 passengers",
    },
    {
      id: "6",
      timestamp: "2024-01-15T10:10:00Z",
      type: "signal_change",
      user: "operator_001",
      action: "Manual Signal Control",
      details: "Changed multiple signals in South Corridor for maintenance window",
      result: "success",
      impact: "Enabled scheduled maintenance without service disruption",
    },
  ])

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "ai_decision":
        return <Brain className="h-4 w-4 text-blue-400" />
      case "manual_override":
        return <User className="h-4 w-4 text-yellow-400" />
      case "emergency_stop":
        return <AlertTriangle className="h-4 w-4 text-red-400" />
      case "signal_change":
        return <Settings className="h-4 w-4 text-green-400" />
      case "system_action":
        return <Settings className="h-4 w-4 text-purple-400" />
      default:
        return <History className="h-4 w-4 text-gray-400" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "ai_decision":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "manual_override":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "emergency_stop":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "signal_change":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "system_action":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getResultColor = (result: string) => {
    switch (result) {
      case "success":
        return "text-green-400"
      case "failed":
        return "text-red-400"
      case "pending":
        return "text-yellow-400"
      default:
        return "text-gray-400"
    }
  }

  const filteredActions = actions.filter((action) => {
    const matchesSearch =
      action.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      action.details.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || action.type === filterType
    const matchesResult = filterResult === "all" || action.result === filterResult

    return matchesSearch && matchesType && matchesResult
  })

  return (
    <div className="space-y-6">
      {/* Header and Filters */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Control History</h3>
            <p className="text-muted-foreground">Audit trail of all system actions and decisions</p>
          </div>

          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search actions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="ai_decision">AI Decisions</SelectItem>
              <SelectItem value="manual_override">Manual Overrides</SelectItem>
              <SelectItem value="emergency_stop">Emergency Stops</SelectItem>
              <SelectItem value="signal_change">Signal Changes</SelectItem>
              <SelectItem value="system_action">System Actions</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterResult} onValueChange={setFilterResult}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by result" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Results</SelectItem>
              <SelectItem value="success">Success</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center justify-center">
            <Badge variant="outline">
              {filteredActions.length} of {actions.length} actions
            </Badge>
          </div>
        </div>
      </Card>

      {/* Action History */}
      <div className="space-y-3">
        {filteredActions.map((action) => (
          <Card key={action.id} className="p-4 railway-glow">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <div className="mt-1">{getTypeIcon(action.type)}</div>

                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-semibold text-foreground">{action.action}</h4>
                    <Badge variant="outline" className={`text-xs ${getTypeColor(action.type)}`}>
                      {action.type.replace("_", " ").toUpperCase()}
                    </Badge>
                    <Badge variant="outline" className={`text-xs ${getResultColor(action.result)}`}>
                      {action.result.toUpperCase()}
                    </Badge>
                  </div>

                  <p className="text-sm text-muted-foreground mb-2">{action.details}</p>

                  {action.impact && (
                    <div className="p-2 bg-muted/30 rounded text-xs text-foreground mb-2">
                      <strong>Impact:</strong> {action.impact}
                    </div>
                  )}

                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span>{new Date(action.timestamp).toLocaleString()}</span>
                    {action.user && (
                      <div className="flex items-center space-x-1">
                        <User className="h-3 w-3" />
                        <span>{action.user}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredActions.length === 0 && (
        <Card className="p-12 railway-glow">
          <div className="text-center">
            <History className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No Actions Found</h3>
            <p className="text-muted-foreground">
              No actions match your current filters. Try adjusting your search criteria.
            </p>
          </div>
        </Card>
      )}
    </div>
  )
}
