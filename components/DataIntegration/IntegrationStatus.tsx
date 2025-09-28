"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle, AlertTriangle, Clock, RefreshCw, Database, Upload, Zap } from "lucide-react"

const integrationSources = [
  {
    id: "irctc-api",
    name: "IRCTC Live API",
    status: "connected",
    lastUpdate: "30 seconds ago",
    dataPoints: 15420,
    health: 98.5,
    icon: Database,
  },
  {
    id: "suburban-csv",
    name: "Suburban Train Data",
    status: "connected",
    lastUpdate: "2 hours ago",
    dataPoints: 8750,
    health: 100,
    icon: Upload,
  },
  {
    id: "signal-system",
    name: "Signal Control System",
    status: "warning",
    lastUpdate: "5 minutes ago",
    dataPoints: 2340,
    health: 85.2,
    icon: Zap,
  },
  {
    id: "passenger-load",
    name: "Passenger Load Sensors",
    status: "error",
    lastUpdate: "15 minutes ago",
    dataPoints: 0,
    health: 0,
    icon: AlertTriangle,
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "connected":
      return <CheckCircle className="h-5 w-5 text-green-400" />
    case "warning":
      return <AlertTriangle className="h-5 w-5 text-yellow-400" />
    case "error":
      return <XCircle className="h-5 w-5 text-red-400" />
    default:
      return <Clock className="h-5 w-5 text-gray-400" />
  }
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "connected":
      return <Badge className="bg-green-600 text-green-100">Connected</Badge>
    case "warning":
      return <Badge className="bg-yellow-600 text-yellow-100">Warning</Badge>
    case "error":
      return <Badge variant="destructive">Error</Badge>
    default:
      return <Badge variant="outline">Unknown</Badge>
  }
}

export default function IntegrationStatus() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-green-900/20 border-green-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-400">2</div>
                <div className="text-sm text-green-300">Active Sources</div>
              </div>
              <CheckCircle className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-yellow-900/20 border-yellow-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-yellow-400">1</div>
                <div className="text-sm text-yellow-300">Warnings</div>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-red-900/20 border-red-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-red-400">1</div>
                <div className="text-sm text-red-300">Errors</div>
              </div>
              <XCircle className="h-8 w-8 text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-cyan-900/20 border-cyan-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-cyan-400">26.5K</div>
                <div className="text-sm text-cyan-300">Data Points</div>
              </div>
              <Database className="h-8 w-8 text-cyan-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-cyan-400">Data Sources</CardTitle>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {integrationSources.map((source) => {
              const IconComponent = source.icon
              return (
                <div
                  key={source.id}
                  className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-gray-700 rounded-lg">
                      <IconComponent className="h-6 w-6 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="font-medium text-white">{source.name}</h4>
                      <p className="text-sm text-gray-400">
                        {source.dataPoints.toLocaleString()} data points • Last update: {source.lastUpdate}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-sm font-medium text-white">{source.health}%</div>
                      <div className="text-xs text-gray-400">Health</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(source.status)}
                      {getStatusBadge(source.status)}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">API Usage Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">IRCTC API Calls (Today)</span>
                <span className="text-white font-medium">847 / 1000</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-cyan-400 h-2 rounded-full" style={{ width: "84.7%" }}></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Rate Limit Status</span>
                <Badge className="bg-green-600 text-green-100">Normal</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Data Freshness</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Live Train Positions</span>
                <span className="text-green-400 font-medium">Real-time</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Station Data</span>
                <span className="text-yellow-400 font-medium">5 min delay</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Schedule Data</span>
                <span className="text-green-400 font-medium">Current</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Passenger Load</span>
                <span className="text-red-400 font-medium">15 min delay</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
