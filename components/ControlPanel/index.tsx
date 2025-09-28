"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { EmergencyControls } from "./EmergencyControls"
import { SignalController } from "./SignalController"
import { SectionController } from "./SectionController"
import { ManualOverride } from "./ManualOverride"
import { ControlHistory } from "./ControlHistory"
import { AlertTriangle, Shield, Radio, History, Zap } from "lucide-react"

export function ControlPanel() {
  const [activeTab, setActiveTab] = useState("emergency")

  const tabs = [
    { id: "emergency", label: "Emergency", icon: AlertTriangle, color: "text-red-400" },
    { id: "signals", label: "Signals", icon: Radio, color: "text-blue-400" },
    { id: "sections", label: "Sections", icon: Shield, color: "text-green-400" },
    { id: "override", label: "Override", icon: Zap, color: "text-yellow-400" },
    { id: "history", label: "History", icon: History, color: "text-purple-400" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Control Panel</h2>
          <p className="text-muted-foreground">Emergency controls, signal management, and section monitoring</p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-3 py-1 rounded-lg bg-green-500/20 border border-green-500/30">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm text-green-400">All Systems Operational</span>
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
        {activeTab === "emergency" && <EmergencyControls />}
        {activeTab === "signals" && <SignalController />}
        {activeTab === "sections" && <SectionController />}
        {activeTab === "override" && <ManualOverride />}
        {activeTab === "history" && <ControlHistory />}
      </div>
    </div>
  )
}
