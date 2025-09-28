"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Train, Settings, Brain, BarChart3, Database, TestTube, Shield } from "lucide-react"
import { ControlPanel } from "./ControlPanel"
import { AIEngine } from "./AIEngine"
import KPIDashboard from "./KPIDashboard"
import DataIntegration from "./DataIntegration"
import WhatIfSimulator from "./WhatIfSimulator"
import { useLiveData } from "@/hooks/use-live-data"

export function MainDashboard() {
  const [activeModule, setActiveModule] = useState("control")
  const { metrics, isConnected, lastUpdate } = useLiveData()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex h-20 items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Train className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">Railway Control System v5.0</h1>
                <p className="text-sm text-muted-foreground">AI-Powered Infrastructure Management</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <div
                className={`h-2 w-2 rounded-full ${isConnected ? "bg-green-500 animate-pulse" : "bg-red-500"}`}
              ></div>
              <span className="text-muted-foreground">{isConnected ? "System Online" : "System Offline"}</span>
            </div>
            <div className="text-xs text-muted-foreground">Last Update: {lastUpdate.toLocaleTimeString()}</div>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className="w-80 border-r border-border bg-card/30 backdrop-blur-sm">
          <nav className="p-6 space-y-2">
            <Button
              variant={activeModule === "control" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveModule("control")}
            >
              <Shield className="h-4 w-4 mr-3" />
              Control Panel
            </Button>

            <Button
              variant={activeModule === "ai" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveModule("ai")}
            >
              <Brain className="h-4 w-4 mr-3" />
              AI Decision Engine
            </Button>

            <Button
              variant={activeModule === "kpi" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveModule("kpi")}
            >
              <BarChart3 className="h-4 w-4 mr-3" />
              KPI Dashboard
            </Button>

            <Button
              variant={activeModule === "data" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveModule("data")}
            >
              <Database className="h-4 w-4 mr-3" />
              Data Integration
            </Button>

            <Button
              variant={activeModule === "simulator" ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveModule("simulator")}
            >
              <TestTube className="h-4 w-4 mr-3" />
              What-If Simulator
            </Button>
          </nav>

          {/* System Status Panel */}
          <div className="p-6 border-t border-border">
            <h3 className="text-sm font-semibold text-foreground mb-4">Live System Metrics</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Active Trains</span>
                <span className="text-sm font-medium text-foreground">{metrics.trainCount}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">System Health</span>
                <div className="flex items-center space-x-2">
                  <div
                    className={`h-2 w-2 rounded-full ${metrics.systemHealth > 95 ? "bg-green-500" : metrics.systemHealth > 90 ? "bg-yellow-500" : "bg-red-500"}`}
                  ></div>
                  <span className="text-xs text-green-400">{metrics.systemHealth.toFixed(1)}%</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">On-Time Performance</span>
                <span className="text-xs text-cyan-400">{metrics.onTimePerformance.toFixed(1)}%</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Emergency Alerts</span>
                <div className="flex items-center space-x-2">
                  <div
                    className={`h-2 w-2 rounded-full ${metrics.emergencyAlerts > 0 ? "bg-red-500 animate-pulse" : "bg-green-500"}`}
                  ></div>
                  <span className={`text-xs ${metrics.emergencyAlerts > 0 ? "text-red-400" : "text-green-400"}`}>
                    {metrics.emergencyAlerts}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {activeModule === "control" && <ControlPanel />}

            {activeModule === "ai" && <AIEngine />}

            {activeModule === "kpi" && <KPIDashboard />}

            {activeModule === "data" && <DataIntegration />}

            {activeModule === "simulator" && <WhatIfSimulator />}
          </div>
        </main>
      </div>
    </div>
  )
}
