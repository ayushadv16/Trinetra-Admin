"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"

const performanceData = [
  { time: "00:00", onTimePerformance: 92, throughput: 85, efficiency: 88 },
  { time: "04:00", onTimePerformance: 89, throughput: 78, efficiency: 85 },
  { time: "08:00", onTimePerformance: 76, throughput: 95, efficiency: 82 },
  { time: "12:00", onTimePerformance: 82, throughput: 92, efficiency: 87 },
  { time: "16:00", onTimePerformance: 88, throughput: 89, efficiency: 91 },
  { time: "20:00", onTimePerformance: 94, throughput: 87, efficiency: 93 },
]

const capacityData = [
  { time: "00:00", utilized: 65, available: 100 },
  { time: "04:00", utilized: 45, available: 100 },
  { time: "08:00", utilized: 95, available: 100 },
  { time: "12:00", utilized: 88, available: 100 },
  { time: "16:00", utilized: 92, available: 100 },
  { time: "20:00", utilized: 78, available: 100 },
]

export function PerformanceTrends() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Performance Metrics Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1F2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="onTimePerformance"
                  stroke="#00d4ff"
                  strokeWidth={2}
                  name="On-Time Performance (%)"
                />
                <Line type="monotone" dataKey="throughput" stroke="#10b981" strokeWidth={2} name="Throughput (%)" />
                <Line type="monotone" dataKey="efficiency" stroke="#f59e0b" strokeWidth={2} name="Efficiency (%)" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Capacity Utilization</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={capacityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1F2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="available"
                  stackId="1"
                  stroke="#374151"
                  fill="#374151"
                  name="Available Capacity"
                />
                <Area
                  type="monotone"
                  dataKey="utilized"
                  stackId="1"
                  stroke="#00d4ff"
                  fill="#00d4ff"
                  fillOpacity={0.6}
                  name="Utilized Capacity"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">94.2%</div>
              <div className="text-sm text-gray-400">Avg On-Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">87.8%</div>
              <div className="text-sm text-gray-400">Avg Throughput</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">89.3%</div>
              <div className="text-sm text-gray-400">Avg Efficiency</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-cyan-400">77.2%</div>
              <div className="text-sm text-gray-400">Avg Capacity</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
