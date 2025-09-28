"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, Train, Clock, Target, Filter } from "lucide-react"

export function ThroughputAnalysis() {
  const [timeRange, setTimeRange] = useState("24h")
  const [trainType, setTrainType] = useState("all")

  const [hourlyThroughput] = useState([
    { hour: "00:00", express: 8, local: 12, freight: 2, total: 22 },
    { hour: "01:00", express: 6, local: 10, freight: 3, total: 19 },
    { hour: "02:00", express: 4, local: 8, freight: 4, total: 16 },
    { hour: "03:00", express: 3, local: 6, freight: 5, total: 14 },
    { hour: "04:00", express: 5, local: 8, freight: 4, total: 17 },
    { hour: "05:00", express: 12, local: 18, freight: 3, total: 33 },
    { hour: "06:00", express: 20, local: 25, freight: 2, total: 47 },
    { hour: "07:00", express: 25, local: 30, freight: 1, total: 56 },
    { hour: "08:00", express: 28, local: 35, freight: 1, total: 64 },
    { hour: "09:00", express: 22, local: 28, freight: 2, total: 52 },
    { hour: "10:00", express: 18, local: 24, freight: 3, total: 45 },
    { hour: "11:00", express: 20, local: 26, freight: 2, total: 48 },
  ])

  const [sectionThroughput] = useState([
    { section: "North Corridor", current: 42, target: 45, capacity: 50, efficiency: 93 },
    { section: "South Corridor", current: 36, target: 40, capacity: 45, efficiency: 90 },
    { section: "Central Junction", current: 38, target: 42, capacity: 48, efficiency: 90 },
  ])

  const [peakAnalysis] = useState([
    { period: "Morning Peak", time: "07:00-09:00", throughput: 60, utilization: 85, bottlenecks: 2 },
    { period: "Midday", time: "11:00-14:00", throughput: 45, utilization: 68, bottlenecks: 0 },
    { period: "Evening Peak", time: "17:00-19:00", throughput: 58, utilization: 82, bottlenecks: 1 },
    { period: "Night", time: "22:00-05:00", throughput: 18, utilization: 25, bottlenecks: 0 },
  ])

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 95) return "text-green-400"
    if (efficiency >= 85) return "text-yellow-400"
    return "text-red-400"
  }

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 80) return "bg-red-500/20 text-red-400 border-red-500/30"
    if (utilization >= 60) return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
    return "bg-green-500/20 text-green-400 border-green-500/30"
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

            <Select value={trainType} onValueChange={setTrainType}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="express">Express</SelectItem>
                <SelectItem value="local">Local</SelectItem>
                <SelectItem value="freight">Freight</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button variant="outline" size="sm">
            Export Data
          </Button>
        </div>
      </Card>

      {/* Throughput Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-muted-foreground">Current Throughput</span>
          </div>
          <div className="text-2xl font-bold text-foreground">48</div>
          <div className="text-xs text-muted-foreground">trains/hour</div>
          <div className="text-xs text-green-400 mt-1">+12% from yesterday</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="h-4 w-4 text-green-400" />
            <span className="text-sm text-muted-foreground">Target Achievement</span>
          </div>
          <div className="text-2xl font-bold text-foreground">94%</div>
          <div className="text-xs text-muted-foreground">of daily target</div>
          <div className="text-xs text-green-400 mt-1">On track</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <Train className="h-4 w-4 text-purple-400" />
            <span className="text-sm text-muted-foreground">Peak Throughput</span>
          </div>
          <div className="text-2xl font-bold text-foreground">64</div>
          <div className="text-xs text-muted-foreground">at 08:00</div>
          <div className="text-xs text-purple-400 mt-1">Daily maximum</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="h-4 w-4 text-orange-400" />
            <span className="text-sm text-muted-foreground">Avg Interval</span>
          </div>
          <div className="text-2xl font-bold text-foreground">1.25m</div>
          <div className="text-xs text-muted-foreground">between trains</div>
          <div className="text-xs text-orange-400 mt-1">Optimal range</div>
        </Card>
      </div>

      {/* Hourly Throughput Chart */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Hourly Throughput Analysis</h3>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-blue-500"></div>
              <span className="text-muted-foreground">Express</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span className="text-muted-foreground">Local</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-orange-500"></div>
              <span className="text-muted-foreground">Freight</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-purple-500"></div>
              <span className="text-muted-foreground">Total</span>
            </div>
          </div>
        </div>

        <div className="h-64 flex items-end space-x-2">
          {hourlyThroughput.map((data, index) => (
            <div key={index} className="flex-1 flex flex-col items-center space-y-1">
              <div className="w-full flex flex-col items-center space-y-1">
                <div
                  className="w-full bg-purple-500/30 rounded-t"
                  style={{ height: `${(data.total / 64) * 200}px` }}
                ></div>
                <div
                  className="w-full bg-blue-500/50 rounded"
                  style={{ height: `${(data.express / 64) * 200}px` }}
                ></div>
                <div
                  className="w-full bg-green-500/50 rounded"
                  style={{ height: `${(data.local / 64) * 200}px` }}
                ></div>
                <div
                  className="w-full bg-orange-500/50 rounded-b"
                  style={{ height: `${(data.freight / 64) * 200}px` }}
                ></div>
              </div>
              <span className="text-xs text-muted-foreground transform -rotate-45 origin-center">{data.hour}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Section Performance */}
      <Card className="p-6 railway-glow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Section Performance</h3>
        <div className="space-y-4">
          {sectionThroughput.map((section, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-muted/5 rounded-lg border border-border/50"
            >
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">{section.section}</span>
                  <span className={`text-sm font-medium ${getEfficiencyColor(section.efficiency)}`}>
                    {section.efficiency}% efficiency
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>Current: {section.current}/h</span>
                  <span>Target: {section.target}/h</span>
                  <span>Capacity: {section.capacity}/h</span>
                </div>
                <div className="mt-2 w-full bg-muted/20 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(section.current / section.capacity) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Peak Analysis */}
      <Card className="p-6 railway-glow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Peak Period Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {peakAnalysis.map((period, index) => (
            <div key={index} className="p-4 bg-muted/5 rounded-lg border border-border/50">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-foreground">{period.period}</span>
                <span className={`px-2 py-1 rounded text-xs border ${getUtilizationColor(period.utilization)}`}>
                  {period.utilization}%
                </span>
              </div>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div>Time: {period.time}</div>
                <div>Throughput: {period.throughput}/h</div>
                <div className="flex items-center justify-between">
                  <span>Bottlenecks:</span>
                  <span className={period.bottlenecks > 0 ? "text-red-400" : "text-green-400"}>
                    {period.bottlenecks}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
