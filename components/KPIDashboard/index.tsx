"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { MetricsGrid } from "./MetricsGrid"
import { ThroughputAnalysis } from "./ThroughputAnalysis"
import { DelayAnalysis } from "./DelayAnalysis"
import { BottleneckHeatmap } from "./BottleneckHeatmap"
import { PerformanceTrends } from "./PerformanceTrends"
import { AlertsPanel } from "./AlertsPanel"
import { BarChart3, TrendingUp, Clock, MapPin, AlertTriangle, Activity } from "lucide-react"

export default function KPIDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3, color: "text-blue-400" },
    { id: "throughput", label: "Throughput", icon: TrendingUp, color: "text-green-400" },
    { id: "delays", label: "Delays", icon: Clock, color: "text-yellow-400" },
    { id: "bottlenecks", label: "Bottlenecks", icon: MapPin, color: "text-red-400" },
    { id: "trends", label: "Trends", icon: Activity, color: "text-purple-400" },
    { id: "alerts", label: "Alerts", icon: AlertTriangle, color: "text-orange-400" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">KPI Dashboard</h2>
          <p className="text-muted-foreground">Performance metrics, throughput analysis, and real-time monitoring</p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-3 py-1 rounded-lg bg-green-500/20 border border-green-500/30">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm text-green-400">Real-time Data</span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <Card className="p-1 railway-glow">
        <div className="flex space-x-1">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <Icon className={`h-4 w-4 ${activeTab === tab.id ? "" : tab.color}`} />
                <span className="font-medium">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </Card>

      {/* Tab Content */}
      <div className="min-h-[600px]">
        {activeTab === "overview" && <MetricsGrid />}
        {activeTab === "throughput" && <ThroughputAnalysis />}
        {activeTab === "delays" && <DelayAnalysis />}
        {activeTab === "bottlenecks" && <BottleneckHeatmap />}
        {activeTab === "trends" && <PerformanceTrends />}
        {activeTab === "alerts" && <AlertsPanel />}
      </div>
    </div>
  )
}

export { KPIDashboard }
