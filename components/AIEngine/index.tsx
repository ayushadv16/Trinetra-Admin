"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { DecisionDisplay } from "./DecisionDisplay"
import { AlgorithmSelector } from "./AlgorithmSelector"
import { ConfidenceMetrics } from "./ConfidenceMetrics"
import { OverrideInterface } from "./OverrideInterface"
import { PerformanceTracker } from "./PerformanceTracker"
import { Brain, Settings, TrendingUp, Zap, BarChart3 } from "lucide-react"

export function AIEngine() {
  const [activeTab, setActiveTab] = useState("decisions")

  const tabs = [
    { id: "decisions", label: "Decisions", icon: Brain, color: "text-blue-400" },
    { id: "algorithms", label: "Algorithms", icon: Settings, color: "text-green-400" },
    { id: "confidence", label: "Confidence", icon: BarChart3, color: "text-purple-400" },
    { id: "override", label: "Override", icon: Zap, color: "text-yellow-400" },
    { id: "performance", label: "Performance", icon: TrendingUp, color: "text-orange-400" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">AI Decision Engine</h2>
          <p className="text-muted-foreground">Intelligent optimization algorithms and decision support systems</p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-3 py-1 rounded-lg bg-blue-500/20 border border-blue-500/30">
            <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></div>
            <span className="text-sm text-blue-400">AI Engine Active</span>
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
        {activeTab === "decisions" && <DecisionDisplay />}
        {activeTab === "algorithms" && <AlgorithmSelector />}
        {activeTab === "confidence" && <ConfidenceMetrics />}
        {activeTab === "override" && <OverrideInterface />}
        {activeTab === "performance" && <PerformanceTracker />}
      </div>
    </div>
  )
}
