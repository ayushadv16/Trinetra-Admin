"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { BarChart3, TrendingUp, Target, AlertTriangle } from "lucide-react"

export function ConfidenceMetrics() {
  const [confidenceData] = useState([
    { time: "10:00", confidence: 92, decisions: 8 },
    { time: "10:15", confidence: 87, decisions: 12 },
    { time: "10:30", confidence: 94, decisions: 6 },
    { time: "10:45", confidence: 89, decisions: 15 },
    { time: "11:00", confidence: 91, decisions: 9 },
    { time: "11:15", confidence: 85, decisions: 18 },
    { time: "11:30", confidence: 96, decisions: 4 },
  ])

  const [algorithmConfidence] = useState([
    { algorithm: "CP-SAT", confidence: 94, decisions: 25 },
    { algorithm: "Criticality", confidence: 89, decisions: 32 },
    { algorithm: "Greedy", confidence: 82, decisions: 45 },
    { algorithm: "Max Delay", confidence: 91, decisions: 18 },
  ])

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-green-400"
    if (confidence >= 80) return "text-yellow-400"
    return "text-red-400"
  }

  const getConfidenceBg = (confidence: number) => {
    if (confidence >= 90) return "bg-green-500/20 border-green-500/30"
    if (confidence >= 80) return "bg-yellow-500/20 border-yellow-500/30"
    return "bg-red-500/20 border-red-500/30"
  }

  return (
    <div className="space-y-6">
      {/* Confidence Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="h-4 w-4 text-green-400" />
            <span className="text-sm text-muted-foreground">Overall Confidence</span>
          </div>
          <div className="text-2xl font-bold text-green-400">91%</div>
          <div className="text-xs text-muted-foreground">+3% from last hour</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <BarChart3 className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-muted-foreground">High Confidence</span>
          </div>
          <div className="text-2xl font-bold text-blue-400">78%</div>
          <div className="text-xs text-muted-foreground">Decisions &gt;90%</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="h-4 w-4 text-purple-400" />
            <span className="text-sm text-muted-foreground">Trend</span>
          </div>
          <div className="text-2xl font-bold text-purple-400">↗</div>
          <div className="text-xs text-muted-foreground">Improving</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="h-4 w-4 text-yellow-400" />
            <span className="text-sm text-muted-foreground">Low Confidence</span>
          </div>
          <div className="text-2xl font-bold text-yellow-400">3</div>
          <div className="text-xs text-muted-foreground">Decisions &lt;70%</div>
        </Card>
      </div>

      {/* Confidence Trend Chart */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Confidence Trend</h3>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <div className="h-2 w-2 rounded-full bg-primary"></div>
            <span>Confidence Level</span>
          </div>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={confidenceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
              <XAxis dataKey="time" stroke="#a0a0a0" />
              <YAxis stroke="#a0a0a0" domain={[70, 100]} />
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
                dataKey="confidence"
                stroke="#00d4ff"
                strokeWidth={2}
                dot={{ fill: "#00d4ff", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: "#00d4ff", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Algorithm Performance */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Algorithm Confidence Comparison</h3>
        </div>

        <div className="space-y-4">
          {algorithmConfidence.map((algo) => (
            <div key={algo.algorithm} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{algo.algorithm}</span>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm font-medium ${getConfidenceColor(algo.confidence)}`}>
                    {algo.confidence}%
                  </span>
                  <span className="text-xs text-muted-foreground">({algo.decisions} decisions)</span>
                </div>
              </div>
              <Progress value={algo.confidence} className="h-2" />
            </div>
          ))}
        </div>
      </Card>

      {/* Decision Distribution */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Decision Volume by Algorithm</h3>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={algorithmConfidence}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
              <XAxis dataKey="algorithm" stroke="#a0a0a0" />
              <YAxis stroke="#a0a0a0" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #2d2d2d",
                  borderRadius: "8px",
                  color: "#ffffff",
                }}
              />
              <Bar dataKey="decisions" fill="#00d4ff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Confidence Thresholds */}
      <Card className="p-6 railway-glow">
        <h3 className="text-lg font-semibold text-foreground mb-4">Confidence Thresholds</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 rounded-lg border ${getConfidenceBg(95)}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">High Confidence</span>
              <span className="text-xs">≥90%</span>
            </div>
            <div className="text-lg font-bold text-green-400">Auto-Execute</div>
            <div className="text-xs text-muted-foreground">Decisions executed automatically</div>
          </div>

          <div className={`p-4 rounded-lg border ${getConfidenceBg(85)}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Medium Confidence</span>
              <span className="text-xs">70-89%</span>
            </div>
            <div className="text-lg font-bold text-yellow-400">Review Required</div>
            <div className="text-xs text-muted-foreground">Manual approval needed</div>
          </div>

          <div className={`p-4 rounded-lg border ${getConfidenceBg(65)}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Low Confidence</span>
              <span className="text-xs">&lt;70%</span>
            </div>
            <div className="text-lg font-bold text-red-400">Manual Override</div>
            <div className="text-xs text-muted-foreground">Human decision required</div>
          </div>
        </div>
      </Card>
    </div>
  )
}
