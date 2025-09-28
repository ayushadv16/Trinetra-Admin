"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Train, Clock, TrendingUp, Users, Zap, Shield, Target, AlertTriangle } from "lucide-react"
import type { KPIMetrics } from "@/lib/types"

export function MetricsGrid() {
  const [currentMetrics] = useState<KPIMetrics>({
    throughput: {
      trainsPerHour: 42,
      byType: {
        express: 18,
        local: 20,
        freight: 4,
      },
    },
    punctuality: {
      onTimePerformance: 87.5,
      averageDelay: 3.2,
    },
    capacity: {
      trackUtilization: 78,
      platformUtilization: 85,
    },
    timestamp: new Date().toISOString(),
  })

  const [sparklineData] = useState([
    { time: "10:00", value: 85 },
    { time: "10:15", value: 82 },
    { time: "10:30", value: 88 },
    { time: "10:45", value: 87 },
    { time: "11:00", value: 91 },
    { time: "11:15", value: 89 },
  ])

  const [trainTypeData] = useState([
    { name: "Express", value: 18, color: "#00d4ff" },
    { name: "Local", value: 20, color: "#00ff88" },
    { name: "Freight", value: 4, color: "#ffa500" },
  ])

  const [sectionMetrics] = useState([
    {
      section: "North Corridor",
      throughput: 92,
      punctuality: 89,
      utilization: 85,
      status: "operational",
    },
    {
      section: "South Corridor",
      throughput: 76,
      punctuality: 82,
      utilization: 72,
      status: "warning",
    },
    {
      section: "Central Junction",
      throughput: 88,
      punctuality: 91,
      utilization: 78,
      status: "operational",
    },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "status-operational"
      case "warning":
        return "status-warning"
      case "critical":
        return "status-critical"
      default:
        return "status-offline"
    }
  }

  const getPerformanceColor = (value: number, threshold = 80) => {
    if (value >= threshold + 10) return "text-green-400"
    if (value >= threshold) return "text-yellow-400"
    return "text-red-400"
  }

  return (
    <div className="space-y-6">
      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 railway-glow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Train className="h-5 w-5 text-blue-400" />
              <span className="text-sm font-medium text-muted-foreground">Throughput</span>
            </div>
            <Badge variant="outline" className="text-green-400 border-green-500/30">
              +8%
            </Badge>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-foreground">{currentMetrics.throughput.trainsPerHour}</div>
            <div className="text-sm text-muted-foreground">trains/hour</div>
            <div className="h-8">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sparklineData}>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#00d4ff"
                    strokeWidth={2}
                    dot={false}
                    activeDot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        <Card className="p-6 railway-glow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-green-400" />
              <span className="text-sm font-medium text-muted-foreground">Punctuality</span>
            </div>
            <Badge variant="outline" className="text-yellow-400 border-yellow-500/30">
              -2%
            </Badge>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-foreground">{currentMetrics.punctuality.onTimePerformance}%</div>
            <div className="text-sm text-muted-foreground">on-time performance</div>
            <Progress value={currentMetrics.punctuality.onTimePerformance} className="h-2" />
          </div>
        </Card>

        <Card className="p-6 railway-glow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-purple-400" />
              <span className="text-sm font-medium text-muted-foreground">Track Utilization</span>
            </div>
            <Badge variant="outline" className="text-green-400 border-green-500/30">
              Optimal
            </Badge>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-foreground">{currentMetrics.capacity.trackUtilization}%</div>
            <div className="text-sm text-muted-foreground">capacity used</div>
            <Progress value={currentMetrics.capacity.trackUtilization} className="h-2" />
          </div>
        </Card>

        <Card className="p-6 railway-glow">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-orange-400" />
              <span className="text-sm font-medium text-muted-foreground">Avg Delay</span>
            </div>
            <Badge variant="outline" className="text-red-400 border-red-500/30">
              +0.5m
            </Badge>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-foreground">{currentMetrics.punctuality.averageDelay}m</div>
            <div className="text-sm text-muted-foreground">minutes</div>
            <div className="text-xs text-muted-foreground">Target: &lt;2.5m</div>
          </div>
        </Card>
      </div>

      {/* Train Type Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 railway-glow">
          <h3 className="text-lg font-semibold text-foreground mb-4">Train Type Distribution</h3>
          <div className="flex items-center justify-center">
            <div className="h-48 w-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={trainTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {trainTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a1a1a",
                      border: "1px solid #2d2d2d",
                      borderRadius: "8px",
                      color: "#ffffff",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4">
            {trainTypeData.map((type) => (
              <div key={type.name} className="text-center">
                <div className="h-3 w-3 rounded-full mx-auto mb-1" style={{ backgroundColor: type.color }}></div>
                <div className="text-sm font-medium text-foreground">{type.value}</div>
                <div className="text-xs text-muted-foreground">{type.name}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Safety & Efficiency Metrics */}
        <Card className="p-6 railway-glow">
          <h3 className="text-lg font-semibold text-foreground mb-4">Safety & Efficiency</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-green-400" />
                <span className="text-sm text-muted-foreground">Signal Compliance</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-green-400">99.2%</span>
                <Progress value={99.2} className="w-16 h-2" />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Target className="h-4 w-4 text-blue-400" />
                <span className="text-sm text-muted-foreground">Safety Margins</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-blue-400">98.7%</span>
                <Progress value={98.7} className="w-16 h-2" />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4 text-yellow-400" />
                <span className="text-sm text-muted-foreground">Energy Efficiency</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-yellow-400">87.3%</span>
                <Progress value={87.3} className="w-16 h-2" />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-red-400" />
                <span className="text-sm text-muted-foreground">Incident Rate</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-green-400">0.02%</span>
                <div className="text-xs text-muted-foreground">↓ 15%</div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Section Performance */}
      <Card className="p-6 railway-glow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Section Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sectionMetrics.map((section) => (
            <div key={section.section} className={`p-4 rounded-lg border ${getStatusColor(section.status)}`}>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-foreground">{section.section}</h4>
                <Badge variant="outline" className={`text-xs ${getStatusColor(section.status)}`}>
                  {section.status.toUpperCase()}
                </Badge>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-muted-foreground">Throughput</span>
                    <span className={`text-xs font-medium ${getPerformanceColor(section.throughput)}`}>
                      {section.throughput}%
                    </span>
                  </div>
                  <Progress value={section.throughput} className="h-1" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-muted-foreground">Punctuality</span>
                    <span className={`text-xs font-medium ${getPerformanceColor(section.punctuality)}`}>
                      {section.punctuality}%
                    </span>
                  </div>
                  <Progress value={section.punctuality} className="h-1" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-muted-foreground">Utilization</span>
                    <span className={`text-xs font-medium ${getPerformanceColor(section.utilization)}`}>
                      {section.utilization}%
                    </span>
                  </div>
                  <Progress value={section.utilization} className="h-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Real-time Updates */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Real-time Updates</h3>
          <div className="text-xs text-muted-foreground">
            Last updated: {new Date(currentMetrics.timestamp).toLocaleTimeString()}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
            <div className="text-sm font-medium text-green-400">Train NK-2847</div>
            <div className="text-xs text-muted-foreground">Arrived 2 minutes early</div>
          </div>

          <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <div className="text-sm font-medium text-blue-400">Signal CJ-08</div>
            <div className="text-xs text-muted-foreground">Optimized timing +15%</div>
          </div>

          <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
            <div className="text-sm font-medium text-yellow-400">Platform 3</div>
            <div className="text-xs text-muted-foreground">High passenger load</div>
          </div>

          <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
            <div className="text-sm font-medium text-purple-400">AI Decision</div>
            <div className="text-xs text-muted-foreground">Route optimization active</div>
          </div>
        </div>
      </Card>
    </div>
  )
}
