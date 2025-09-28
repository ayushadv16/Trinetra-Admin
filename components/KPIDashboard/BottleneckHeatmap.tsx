"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Filter } from "lucide-react"

export function BottleneckHeatmap() {
  const [timeRange, setTimeRange] = useState("24h")
  const [viewMode, setViewMode] = useState("severity")

  const [bottleneckData] = useState([
    {
      id: "BN001",
      location: "Central Junction - Platform 3",
      section: "Central Junction",
      severity: 95,
      frequency: 12,
      avgDelay: 8.5,
      cause: "Signal Timing",
      status: "Critical",
      coordinates: { x: 45, y: 30 },
    },
    {
      id: "BN002",
      location: "North Corridor - Mile 15",
      section: "North Corridor",
      severity: 78,
      frequency: 8,
      avgDelay: 5.2,
      cause: "Track Capacity",
      status: "High",
      coordinates: { x: 25, y: 15 },
    },
    {
      id: "BN003",
      location: "South Corridor - Bridge 7",
      section: "South Corridor",
      severity: 65,
      frequency: 6,
      avgDelay: 4.1,
      cause: "Speed Restriction",
      status: "Medium",
      coordinates: { x: 70, y: 60 },
    },
    {
      id: "BN004",
      location: "Central Junction - Switch 12A",
      section: "Central Junction",
      severity: 82,
      frequency: 9,
      avgDelay: 6.8,
      cause: "Equipment Age",
      status: "High",
      coordinates: { x: 50, y: 35 },
    },
    {
      id: "BN005",
      location: "North Corridor - Station A",
      section: "North Corridor",
      severity: 45,
      frequency: 4,
      avgDelay: 2.8,
      cause: "Platform Congestion",
      status: "Low",
      coordinates: { x: 30, y: 20 },
    },
    {
      id: "BN006",
      location: "South Corridor - Yard Exit",
      section: "South Corridor",
      severity: 58,
      frequency: 5,
      avgDelay: 3.9,
      cause: "Scheduling Conflict",
      status: "Medium",
      coordinates: { x: 75, y: 70 },
    },
  ])

  const [sectionSummary] = useState([
    {
      section: "Central Junction",
      bottlenecks: 2,
      avgSeverity: 88.5,
      totalDelay: 152,
      status: "Critical",
    },
    {
      section: "North Corridor",
      bottlenecks: 2,
      avgSeverity: 61.5,
      totalDelay: 64,
      status: "Medium",
    },
    {
      section: "South Corridor",
      bottlenecks: 2,
      avgSeverity: 61.5,
      totalDelay: 80,
      status: "Medium",
    },
  ])

  const [resolutionActions] = useState([
    {
      bottleneck: "BN001",
      action: "Signal Timing Optimization",
      priority: "Critical",
      eta: "2 hours",
      assignee: "Signal Team Alpha",
      progress: 75,
    },
    {
      bottleneck: "BN004",
      action: "Switch Replacement Scheduled",
      priority: "High",
      eta: "3 days",
      assignee: "Maintenance Crew B",
      progress: 25,
    },
    {
      bottleneck: "BN002",
      action: "Capacity Analysis Review",
      priority: "Medium",
      eta: "1 week",
      assignee: "Planning Department",
      progress: 10,
    },
  ])

  const getSeverityColor = (severity: number) => {
    if (severity >= 80) return "bg-red-500"
    if (severity >= 60) return "bg-orange-500"
    if (severity >= 40) return "bg-yellow-500"
    return "bg-green-500"
  }

  const getSeverityTextColor = (severity: number) => {
    if (severity >= 80) return "text-red-400"
    if (severity >= 60) return "text-orange-400"
    if (severity >= 40) return "text-yellow-400"
    return "text-green-400"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Critical":
        return "text-red-400 bg-red-500/10 border-red-500/30"
      case "High":
        return "text-orange-400 bg-orange-500/10 border-orange-500/30"
      case "Medium":
        return "text-yellow-400 bg-yellow-500/10 border-yellow-500/30"
      case "Low":
        return "text-green-400 bg-green-500/10 border-green-500/30"
      default:
        return "text-muted-foreground bg-muted/10 border-border"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Critical":
        return "text-red-400"
      case "High":
        return "text-orange-400"
      case "Medium":
        return "text-yellow-400"
      default:
        return "text-green-400"
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <Card className="p-4 railway-glow">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Filters</span>
            </div>

            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1h">Last Hour</SelectItem>
                <SelectItem value="24h">Last 24h</SelectItem>
                <SelectItem value="7d">Last 7 Days</SelectItem>
                <SelectItem value="30d">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>

            <Select value={viewMode} onValueChange={setViewMode}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="severity">By Severity</SelectItem>
                <SelectItem value="frequency">By Frequency</SelectItem>
                <SelectItem value="delay">By Delay Impact</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button variant="outline" size="sm">
            Export Heatmap
          </Button>
        </div>
      </Card>

      {/* Heatmap Visualization */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Network Bottleneck Heatmap</h3>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span className="text-muted-foreground">Low (0-40)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
              <span className="text-muted-foreground">Medium (40-60)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-orange-500"></div>
              <span className="text-muted-foreground">High (60-80)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-red-500"></div>
              <span className="text-muted-foreground">Critical (80+)</span>
            </div>
          </div>
        </div>

        <div className="relative h-96 bg-muted/5 rounded-lg border border-border/50 overflow-hidden">
          {/* Network Layout Background */}
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              {/* Railway Lines */}
              <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="0.5" />
              <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.5" />
              <line x1="20" y1="20" x2="80" y2="80" stroke="currentColor" strokeWidth="0.3" />

              {/* Stations */}
              <circle cx="25" cy="50" r="1" fill="currentColor" />
              <circle cx="50" cy="50" r="1.5" fill="currentColor" />
              <circle cx="75" cy="50" r="1" fill="currentColor" />
              <circle cx="50" cy="25" r="1" fill="currentColor" />
              <circle cx="50" cy="75" r="1" fill="currentColor" />
            </svg>
          </div>

          {/* Bottleneck Points */}
          {bottleneckData.map((bottleneck, index) => (
            <div
              key={index}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={{
                left: `${bottleneck.coordinates.x}%`,
                top: `${bottleneck.coordinates.y}%`,
              }}
            >
              <div
                className={`w-4 h-4 rounded-full ${getSeverityColor(bottleneck.severity)} opacity-80 animate-pulse`}
                style={{
                  boxShadow: `0 0 ${bottleneck.severity / 10}px ${getSeverityColor(bottleneck.severity).replace("bg-", "rgb(")}`,
                }}
              ></div>

              {/* Tooltip */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-background border border-border rounded-lg p-3 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 min-w-48">
                <div className="text-sm font-medium text-foreground">{bottleneck.location}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  <div>
                    Severity: <span className={getSeverityTextColor(bottleneck.severity)}>{bottleneck.severity}%</span>
                  </div>
                  <div>Frequency: {bottleneck.frequency}/day</div>
                  <div>Avg Delay: {bottleneck.avgDelay}m</div>
                  <div>Cause: {bottleneck.cause}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Section Summary */}
      <Card className="p-6 railway-glow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Section Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sectionSummary.map((section, index) => (
            <div key={index} className="p-4 bg-muted/5 rounded-lg border border-border/50">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-foreground">{section.section}</span>
                <span className={`px-2 py-1 rounded text-xs border ${getStatusColor(section.status)}`}>
                  {section.status}
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Bottlenecks:</span>
                  <span className="text-foreground font-medium">{section.bottlenecks}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Avg Severity:</span>
                  <span className={getSeverityTextColor(section.avgSeverity)}>{section.avgSeverity}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Delay:</span>
                  <span className="text-foreground font-medium">{section.totalDelay}m</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Resolution Actions */}
      <Card className="p-6 railway-glow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Active Resolution Actions</h3>
        <div className="space-y-3">
          {resolutionActions.map((action, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-muted/5 rounded-lg border border-border/50"
            >
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">{action.action}</span>
                  <span className={`text-sm font-medium ${getPriorityColor(action.priority)}`}>{action.priority}</span>
                </div>
                <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-2">
                  <span>Bottleneck: {action.bottleneck}</span>
                  <span>ETA: {action.eta}</span>
                  <span>Assignee: {action.assignee}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-muted/20 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${action.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-muted-foreground">{action.progress}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
