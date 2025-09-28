"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Clock, TrendingDown, MapPin, Filter } from "lucide-react"

export function DelayAnalysis() {
  const [timeRange, setTimeRange] = useState("24h")
  const [severityFilter, setSeverityFilter] = useState("all")

  const [delayMetrics] = useState({
    totalDelays: 23,
    avgDelay: 4.2,
    maxDelay: 18,
    onTimePerformance: 87.3,
    trend: "+2.1%",
  })

  const [delaysByCategory] = useState([
    { category: "Signal Issues", count: 8, avgDelay: 6.2, impact: "High" },
    { category: "Track Maintenance", count: 5, avgDelay: 12.4, impact: "Critical" },
    { category: "Weather", count: 4, avgDelay: 3.1, impact: "Medium" },
    { category: "Equipment Failure", count: 3, avgDelay: 8.7, impact: "High" },
    { category: "Traffic Congestion", count: 3, avgDelay: 2.8, impact: "Low" },
  ])

  const [recentDelays] = useState([
    {
      id: "D001",
      train: "EXP-2024",
      route: "Mumbai-Delhi",
      delay: 18,
      cause: "Track Maintenance",
      status: "Active",
      eta: "14:30",
      section: "North Corridor",
    },
    {
      id: "D002",
      train: "LOC-1156",
      route: "Local Circuit",
      delay: 8,
      cause: "Signal Issues",
      status: "Resolving",
      eta: "12:45",
      section: "Central Junction",
    },
    {
      id: "D003",
      train: "FRT-3401",
      route: "Freight Line A",
      delay: 12,
      cause: "Equipment Failure",
      status: "Active",
      eta: "16:20",
      section: "South Corridor",
    },
    {
      id: "D004",
      train: "EXP-1890",
      route: "Chennai-Bangalore",
      delay: 5,
      cause: "Weather",
      status: "Resolved",
      eta: "11:15",
      section: "South Corridor",
    },
  ])

  const [delayTrends] = useState([
    { hour: "08:00", delays: 2, avgDelay: 3.2 },
    { hour: "09:00", delays: 4, avgDelay: 5.1 },
    { hour: "10:00", delays: 3, avgDelay: 4.8 },
    { hour: "11:00", delays: 5, avgDelay: 6.2 },
    { hour: "12:00", delays: 7, avgDelay: 4.9 },
    { hour: "13:00", delays: 6, avgDelay: 7.3 },
    { hour: "14:00", delays: 4, avgDelay: 8.1 },
    { hour: "15:00", delays: 3, avgDelay: 3.7 },
  ])

  const getImpactColor = (impact: string) => {
    switch (impact) {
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "text-red-400 bg-red-500/10"
      case "Resolving":
        return "text-yellow-400 bg-yellow-500/10"
      case "Resolved":
        return "text-green-400 bg-green-500/10"
      default:
        return "text-muted-foreground bg-muted/10"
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

            <Select value={severityFilter} onValueChange={setSeverityFilter}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severity</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button variant="outline" size="sm">
            Generate Report
          </Button>
        </div>
      </Card>

      {/* Delay Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="h-4 w-4 text-red-400" />
            <span className="text-sm text-muted-foreground">Total Delays</span>
          </div>
          <div className="text-2xl font-bold text-foreground">{delayMetrics.totalDelays}</div>
          <div className="text-xs text-muted-foreground">active incidents</div>
          <div className="text-xs text-red-400 mt-1">{delayMetrics.trend} from yesterday</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="h-4 w-4 text-orange-400" />
            <span className="text-sm text-muted-foreground">Avg Delay</span>
          </div>
          <div className="text-2xl font-bold text-foreground">{delayMetrics.avgDelay}m</div>
          <div className="text-xs text-muted-foreground">per incident</div>
          <div className="text-xs text-orange-400 mt-1">Within target</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingDown className="h-4 w-4 text-purple-400" />
            <span className="text-sm text-muted-foreground">Max Delay</span>
          </div>
          <div className="text-2xl font-bold text-foreground">{delayMetrics.maxDelay}m</div>
          <div className="text-xs text-muted-foreground">worst case</div>
          <div className="text-xs text-purple-400 mt-1">Track maintenance</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <MapPin className="h-4 w-4 text-green-400" />
            <span className="text-sm text-muted-foreground">On-Time Performance</span>
          </div>
          <div className="text-2xl font-bold text-foreground">{delayMetrics.onTimePerformance}%</div>
          <div className="text-xs text-muted-foreground">of all trains</div>
          <div className="text-xs text-green-400 mt-1">Above target</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-muted-foreground">Recovery Time</span>
          </div>
          <div className="text-2xl font-bold text-foreground">12m</div>
          <div className="text-xs text-muted-foreground">avg resolution</div>
          <div className="text-xs text-blue-400 mt-1">Improving</div>
        </Card>
      </div>

      {/* Delay Categories */}
      <Card className="p-6 railway-glow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Delay Categories</h3>
        <div className="space-y-3">
          {delaysByCategory.map((category, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-muted/5 rounded-lg border border-border/50"
            >
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">{category.category}</span>
                  <span className={`px-2 py-1 rounded text-xs border ${getImpactColor(category.impact)}`}>
                    {category.impact}
                  </span>
                </div>
                <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                  <span>Count: {category.count}</span>
                  <span>Avg Delay: {category.avgDelay}m</span>
                </div>
              </div>
              <div className="w-16 h-16 flex items-center justify-center">
                <div className="text-2xl font-bold text-foreground">{category.count}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Delays */}
      <Card className="p-6 railway-glow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Delays</h3>
        <div className="space-y-3">
          {recentDelays.map((delay, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-muted/5 rounded-lg border border-border/50"
            >
              <div className="flex-1 grid grid-cols-1 md:grid-cols-6 gap-4">
                <div>
                  <div className="font-medium text-foreground">{delay.train}</div>
                  <div className="text-sm text-muted-foreground">{delay.id}</div>
                </div>
                <div>
                  <div className="text-sm text-foreground">{delay.route}</div>
                  <div className="text-xs text-muted-foreground">{delay.section}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-red-400">{delay.delay}m delay</div>
                  <div className="text-xs text-muted-foreground">ETA: {delay.eta}</div>
                </div>
                <div>
                  <div className="text-sm text-foreground">{delay.cause}</div>
                </div>
                <div>
                  <span className={`px-2 py-1 rounded text-xs ${getStatusColor(delay.status)}`}>{delay.status}</span>
                </div>
                <div className="flex justify-end">
                  <Button variant="outline" size="sm">
                    Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
