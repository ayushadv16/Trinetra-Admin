"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Shield, Train, Clock, TrendingUp, AlertTriangle, CheckCircle, Settings } from "lucide-react"
import type { SectionStatus } from "@/lib/types"

export function SectionController() {
  const [sections, setSections] = useState<SectionStatus[]>([
    {
      sectionId: "north_corridor",
      name: "North Corridor",
      activeTrains: 12,
      signalStates: [],
      currentDelays: 3.5,
      throughput: 85,
      status: "operational",
      lastUpdated: "2024-01-15T10:30:00Z",
    },
    {
      sectionId: "south_corridor",
      name: "South Corridor",
      activeTrains: 8,
      signalStates: [],
      currentDelays: 7.2,
      throughput: 72,
      status: "warning",
      lastUpdated: "2024-01-15T10:28:00Z",
    },
    {
      sectionId: "central_junction",
      name: "Central Junction",
      activeTrains: 15,
      signalStates: [],
      currentDelays: 1.8,
      throughput: 92,
      status: "operational",
      lastUpdated: "2024-01-15T10:32:00Z",
    },
  ])

  const [selectedSection, setSelectedSection] = useState<string | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational":
        return "status-operational"
      case "warning":
        return "status-warning"
      case "critical":
        return "status-critical"
      case "offline":
        return "status-offline"
      default:
        return "status-offline"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational":
        return <CheckCircle className="h-5 w-5 text-green-400" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-400" />
      case "critical":
        return <AlertTriangle className="h-5 w-5 text-red-400" />
      case "offline":
        return <AlertTriangle className="h-5 w-5 text-gray-400" />
      default:
        return <AlertTriangle className="h-5 w-5 text-gray-400" />
    }
  }

  const getThroughputColor = (throughput: number) => {
    if (throughput >= 90) return "text-green-400"
    if (throughput >= 70) return "text-yellow-400"
    return "text-red-400"
  }

  const takeControl = (sectionId: string) => {
    console.log(`Taking control of section: ${sectionId}`)
    // Implement section control logic
  }

  const overrideAI = (sectionId: string) => {
    console.log(`Overriding AI for section: ${sectionId}`)
    // Implement AI override logic
  }

  return (
    <div className="space-y-6">
      {/* Section Overview */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Section Management</h3>
            <p className="text-muted-foreground">Distributed section monitoring and control</p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">
                {sections.reduce((sum, section) => sum + section.activeTrains, 0)}
              </div>
              <div className="text-xs text-muted-foreground">Active Trains</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">
                {(sections.reduce((sum, section) => sum + section.throughput, 0) / sections.length).toFixed(0)}%
              </div>
              <div className="text-xs text-muted-foreground">Avg Throughput</div>
            </div>
          </div>
        </div>

        {/* Section Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sections.map((section) => (
            <div
              key={section.sectionId}
              className={`p-6 rounded-lg border-2 transition-all duration-200 cursor-pointer ${
                selectedSection === section.sectionId
                  ? "border-primary bg-primary/5"
                  : `border-border hover:border-primary/50 ${getStatusColor(section.status)}`
              }`}
              onClick={() => setSelectedSection(selectedSection === section.sectionId ? null : section.sectionId)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <h4 className="font-semibold text-foreground">{section.name}</h4>
                </div>
                {getStatusIcon(section.status)}
              </div>

              <div className="space-y-4">
                {/* Active Trains */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Train className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Active Trains</span>
                  </div>
                  <span className="text-lg font-semibold text-foreground">{section.activeTrains}</span>
                </div>

                {/* Current Delays */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Avg Delay</span>
                  </div>
                  <span className="text-sm font-medium text-foreground">{section.currentDelays} min</span>
                </div>

                {/* Throughput */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Throughput</span>
                    </div>
                    <span className={`text-sm font-medium ${getThroughputColor(section.throughput)}`}>
                      {section.throughput}%
                    </span>
                  </div>
                  <Progress value={section.throughput} className="h-2" />
                </div>

                {/* Last Updated */}
                <div className="text-xs text-muted-foreground">
                  Updated: {new Date(section.lastUpdated).toLocaleTimeString()}
                </div>
              </div>

              {/* Expanded Controls */}
              {selectedSection === section.sectionId && (
                <div className="mt-6 pt-4 border-t border-border space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <Button size="sm" variant="outline" onClick={() => takeControl(section.sectionId)}>
                      Take Control
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => overrideAI(section.sectionId)}>
                      Override AI
                    </Button>
                  </div>

                  <Button size="sm" variant="ghost" className="w-full">
                    <Settings className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Section Details */}
      {selectedSection && (
        <Card className="p-6 railway-glow">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-foreground">
              {sections.find((s) => s.sectionId === selectedSection)?.name} - Detailed View
            </h4>
            <Button variant="outline" size="sm" onClick={() => setSelectedSection(null)}>
              Close
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-muted/30 rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">Train Capacity</div>
              <div className="text-2xl font-bold text-foreground">85%</div>
              <div className="text-xs text-green-400">+5% from last hour</div>
            </div>

            <div className="p-4 bg-muted/30 rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">Signal Health</div>
              <div className="text-2xl font-bold text-foreground">98%</div>
              <div className="text-xs text-green-400">All systems operational</div>
            </div>

            <div className="p-4 bg-muted/30 rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">Energy Usage</div>
              <div className="text-2xl font-bold text-foreground">1.2MW</div>
              <div className="text-xs text-yellow-400">-3% from average</div>
            </div>

            <div className="p-4 bg-muted/30 rounded-lg">
              <div className="text-sm text-muted-foreground mb-1">Maintenance</div>
              <div className="text-2xl font-bold text-foreground">2</div>
              <div className="text-xs text-muted-foreground">Scheduled tasks</div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
