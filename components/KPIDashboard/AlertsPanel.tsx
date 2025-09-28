"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Clock, CheckCircle, XCircle } from "lucide-react"

const alerts = [
  {
    id: 1,
    type: "critical",
    title: "Signal Failure - Junction A3",
    description: "Primary signal system offline, backup active",
    timestamp: "2 minutes ago",
    status: "active",
    section: "North Corridor",
  },
  {
    id: 2,
    type: "warning",
    title: "High Delay - Route R12",
    description: "Average delay exceeding 15 minutes",
    timestamp: "8 minutes ago",
    status: "investigating",
    section: "Central Junction",
  },
  {
    id: 3,
    type: "info",
    title: "Maintenance Window",
    description: "Scheduled maintenance on Track 7",
    timestamp: "1 hour ago",
    status: "scheduled",
    section: "South Corridor",
  },
  {
    id: 4,
    type: "resolved",
    title: "Power Fluctuation",
    description: "Electrical system stabilized",
    timestamp: "2 hours ago",
    status: "resolved",
    section: "North Corridor",
  },
  {
    id: 5,
    type: "warning",
    title: "Capacity Threshold",
    description: "Section utilization at 95%",
    timestamp: "3 hours ago",
    status: "monitoring",
    section: "Central Junction",
  },
]

const getAlertIcon = (type: string) => {
  switch (type) {
    case "critical":
      return <XCircle className="h-5 w-5 text-red-400" />
    case "warning":
      return <AlertTriangle className="h-5 w-5 text-yellow-400" />
    case "info":
      return <Clock className="h-5 w-5 text-blue-400" />
    case "resolved":
      return <CheckCircle className="h-5 w-5 text-green-400" />
    default:
      return <AlertTriangle className="h-5 w-5 text-gray-400" />
  }
}

const getAlertBadge = (type: string) => {
  switch (type) {
    case "critical":
      return <Badge variant="destructive">Critical</Badge>
    case "warning":
      return <Badge className="bg-yellow-600 text-yellow-100">Warning</Badge>
    case "info":
      return <Badge variant="secondary">Info</Badge>
    case "resolved":
      return <Badge className="bg-green-600 text-green-100">Resolved</Badge>
    default:
      return <Badge variant="outline">Unknown</Badge>
  }
}

export function AlertsPanel() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-red-900/20 border-red-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-red-400">1</div>
                <div className="text-sm text-red-300">Critical</div>
              </div>
              <XCircle className="h-8 w-8 text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-yellow-900/20 border-yellow-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-yellow-400">2</div>
                <div className="text-sm text-yellow-300">Warnings</div>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-900/20 border-blue-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-blue-400">1</div>
                <div className="text-sm text-blue-300">Info</div>
              </div>
              <Clock className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-900/20 border-green-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-400">1</div>
                <div className="text-sm text-green-300">Resolved</div>
              </div>
              <CheckCircle className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">Recent Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start space-x-4 p-4 bg-gray-800/50 rounded-lg border border-gray-700"
              >
                <div className="flex-shrink-0 mt-1">{getAlertIcon(alert.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-white truncate">{alert.title}</h4>
                    {getAlertBadge(alert.type)}
                  </div>
                  <p className="text-sm text-gray-400 mb-2">{alert.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{alert.section}</span>
                    <span>{alert.timestamp}</span>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <Button variant="outline" size="sm" className="text-xs bg-transparent">
                    View
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
