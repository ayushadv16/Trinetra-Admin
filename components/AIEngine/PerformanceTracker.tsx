"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, Target, Clock, CheckCircle, AlertTriangle } from "lucide-react"

export function PerformanceTracker() {
  const [performanceData] = useState([
    { time: "09:00", accuracy: 94, responseTime: 1.2, throughput: 85 },
    { time: "09:30", accuracy: 91, responseTime: 1.8, throughput: 78 },
    { time: "10:00", accuracy: 96, responseTime: 1.1, throughput: 92 },
    { time: "10:30", accuracy: 89, responseTime: 2.1, throughput: 76 },
    { time: "11:00", accuracy: 93, responseTime: 1.5, throughput: 88 },
    { time: "11:30", accuracy: 97, responseTime: 0.9, throughput: 95 },
  ])

  const [decisionOutcomes] = useState([
    { name: "Successful", value: 78, color: "#00ff88" },
    { name: "Partially Successful", value: 16, color: "#ffa500" },
    { name: "Failed", value: 4, color: "#ff4444" },
    { name: "Pending", value: 2, color: "#00d4ff" },
  ])

  const [algorithmPerformance] = useState([
    {
      algorithm: "Rolling Horizon CP-SAT",
      accuracy: 94,
      avgResponseTime: 1.2,
      successRate: 96,
      decisionsToday: 25,
      trend: "up",
    },
    {
      algorithm: "Criticality Scoring",
      accuracy: 89,
      avgResponseTime: 0.8,
      successRate: 92,
      decisionsToday: 32,
      trend: "stable",
    },
    {
      algorithm: "Greedy Lookahead",
      accuracy: 82,
      avgResponseTime: 0.5,
      successRate: 88,
      decisionsToday: 45,
      trend: "down",
    },
    {
      algorithm: "Maximum Delay Impact",
      accuracy: 91,
      avgResponseTime: 1.8,
      successRate: 94,
      decisionsToday: 18,
      trend: "up",
    },
  ])

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-400" />
      case "down":
        return <TrendingUp className="h-4 w-4 text-red-400 rotate-180" />
      case "stable":
        return <Target className="h-4 w-4 text-yellow-400" />
      default:
        return <Target className="h-4 w-4 text-gray-400" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-400"
      case "down":
        return "text-red-400"
      case "stable":
        return "text-yellow-400"
      default:
        return "text-gray-400"
    }
  }

  return (
    <div className="space-y-6">
      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="h-4 w-4 text-green-400" />
            <span className="text-sm text-muted-foreground">Decision Accuracy</span>
          </div>
          <div className="text-2xl font-bold text-green-400">93.5%</div>
          <div className="text-xs text-muted-foreground">+2.1% from yesterday</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-muted-foreground">Avg Response Time</span>
          </div>
          <div className="text-2xl font-bold text-blue-400">1.3s</div>
          <div className="text-xs text-muted-foreground">-0.2s improvement</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="h-4 w-4 text-purple-400" />
            <span className="text-sm text-muted-foreground">Success Rate</span>
          </div>
          <div className="text-2xl font-bold text-purple-400">94%</div>
          <div className="text-xs text-muted-foreground">120 decisions today</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="h-4 w-4 text-orange-400" />
            <span className="text-sm text-muted-foreground">Throughput Impact</span>
          </div>
          <div className="text-2xl font-bold text-orange-400">+12%</div>
          <div className="text-xs text-muted-foreground">Network improvement</div>
        </Card>
      </div>

      {/* Performance Trends */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Performance Trends</h3>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-green-500"></div>
              <span className="text-muted-foreground">Accuracy</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-blue-500"></div>
              <span className="text-muted-foreground">Response Time</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-purple-500"></div>
              <span className="text-muted-foreground">Throughput</span>
            </div>
          </div>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
              <XAxis dataKey="time" stroke="#a0a0a0" />
              <YAxis stroke="#a0a0a0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #2d2d2d",
                  borderRadius: "8px",
                  color: "#ffffff",
                }}
              />
              <Line
                type="monotone"
                dataKey="accuracy"
                stroke="#00ff88"
                strokeWidth={2}
                dot={{ fill: "#00ff88", strokeWidth: 2, r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="throughput"
                stroke="#9333ea"
                strokeWidth={2}
                dot={{ fill: "#9333ea", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Decision Outcomes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 railway-glow">
          <h3 className="text-lg font-semibold text-foreground mb-4">Decision Outcomes</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={decisionOutcomes}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {decisionOutcomes.map((entry, index) => (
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
          <div className="grid grid-cols-2 gap-2 mt-4">
            {decisionOutcomes.map((outcome) => (
              <div key={outcome.name} className="flex items-center space-x-2">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: outcome.color }}></div>
                <span className="text-sm text-muted-foreground">{outcome.name}</span>
                <span className="text-sm font-medium text-foreground">{outcome.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Algorithm Comparison */}
        <Card className="p-6 railway-glow">
          <h3 className="text-lg font-semibold text-foreground mb-4">Algorithm Performance</h3>
          <div className="space-y-4">
            {algorithmPerformance.map((algo) => (
              <div key={algo.algorithm} className="p-3 bg-muted/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{algo.algorithm}</span>
                  <div className="flex items-center space-x-1">
                    {getTrendIcon(algo.trend)}
                    <Badge variant="outline" className="text-xs">
                      {algo.decisionsToday} decisions
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div>
                    <div className="text-muted-foreground mb-1">Accuracy</div>
                    <div className="font-medium text-foreground">{algo.accuracy}%</div>
                    <Progress value={algo.accuracy} className="h-1 mt-1" />
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Response</div>
                    <div className="font-medium text-foreground">{algo.avgResponseTime}s</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Success</div>
                    <div className="font-medium text-foreground">{algo.successRate}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Performance Alerts */}
      <Card className="p-6 railway-glow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Performance Alerts</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
            <AlertTriangle className="h-4 w-4 text-yellow-400" />
            <div className="flex-1">
              <div className="text-sm font-medium text-foreground">Response Time Degradation</div>
              <div className="text-xs text-muted-foreground">
                Greedy Lookahead algorithm showing 15% slower response times in the last hour
              </div>
            </div>
            <Badge variant="outline" className="text-yellow-400 border-yellow-500/30">
              Warning
            </Badge>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
            <CheckCircle className="h-4 w-4 text-green-400" />
            <div className="flex-1">
              <div className="text-sm font-medium text-foreground">Accuracy Improvement</div>
              <div className="text-xs text-muted-foreground">
                CP-SAT algorithm achieved 97% accuracy in the last 30 minutes
              </div>
            </div>
            <Badge variant="outline" className="text-green-400 border-green-500/30">
              Success
            </Badge>
          </div>
        </div>
      </Card>
    </div>
  )
}
