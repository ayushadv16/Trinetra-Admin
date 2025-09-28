"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts"
import { TrendingUp, TrendingDown, Download, Share, AlertTriangle, CheckCircle } from "lucide-react"

interface ResultsAnalysisProps {
  results: any
  scenario: any
}

export default function ResultsAnalysis({ results, scenario }: ResultsAnalysisProps) {
  if (!results || !scenario) {
    return (
      <Card className="bg-gray-900 border-gray-800">
        <CardContent className="p-12 text-center">
          <BarChart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Results Available</h3>
          <p className="text-gray-400">Run a simulation to see detailed results and analysis.</p>
        </CardContent>
      </Card>
    )
  }

  const timelineData = results.timeline || []
  const impactData = [
    { section: "North Corridor", before: 95, after: 71, impact: -24 },
    { section: "South Corridor", before: 88, after: 76, impact: -12 },
    { section: "Central Junction", before: 92, after: 62, impact: -30 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white">Simulation Results</h3>
          <p className="text-gray-400 text-sm">Analysis for: {scenario.name}</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline" size="sm">
            <Share className="h-4 w-4 mr-2" />
            Share Results
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-red-400">{results.metrics?.averageDelay || 12.5}min</div>
                <div className="text-sm text-gray-400">Avg Delay Increase</div>
              </div>
              <TrendingUp className="h-8 w-8 text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-yellow-400">
                  {results.metrics?.throughputReduction || 18.2}%
                </div>
                <div className="text-sm text-gray-400">Throughput Loss</div>
              </div>
              <TrendingDown className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-orange-400">
                  {results.metrics?.passengersAffected?.toLocaleString() || "8,500"}
                </div>
                <div className="text-sm text-gray-400">Passengers Affected</div>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-cyan-400">{results.metrics?.recoveryTime || 145}min</div>
                <div className="text-sm text-gray-400">Recovery Time</div>
              </div>
              <CheckCircle className="h-8 w-8 text-cyan-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Timeline Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timelineData}>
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
                <Line type="monotone" dataKey="trains" stroke="#00d4ff" strokeWidth={2} name="Trains Processed" />
                <Line type="monotone" dataKey="delays" stroke="#f59e0b" strokeWidth={2} name="Delays" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Section Impact Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={impactData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="section" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1F2937",
                    border: "1px solid #374151",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="before" fill="#10b981" name="Before Scenario" />
                <Bar dataKey="after" fill="#f59e0b" name="After Scenario" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">Throughput Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={timelineData}>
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
                dataKey="throughput"
                stroke="#00d4ff"
                fill="#00d4ff"
                fillOpacity={0.3}
                name="Throughput %"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Key Findings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-400 mt-0.5" />
                <div>
                  <h4 className="font-medium text-white">Critical Impact on Central Junction</h4>
                  <p className="text-sm text-gray-400">30% throughput reduction, highest delay increases</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <TrendingDown className="h-5 w-5 text-yellow-400 mt-0.5" />
                <div>
                  <h4 className="font-medium text-white">Cascading Delays</h4>
                  <p className="text-sm text-gray-400">Initial disruption caused 23 secondary delays</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                <div>
                  <h4 className="font-medium text-white">South Corridor Resilience</h4>
                  <p className="text-sm text-gray-400">Minimal impact, good backup capacity</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {results.impactAnalysis?.recommendations?.map((rec: string, index: number) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="h-2 w-2 bg-cyan-400 rounded-full mt-2"></div>
                  <p className="text-sm text-gray-300">{rec}</p>
                </div>
              )) || (
                <>
                  <div className="flex items-start space-x-3">
                    <div className="h-2 w-2 bg-cyan-400 rounded-full mt-2"></div>
                    <p className="text-sm text-gray-300">Implement emergency rerouting through South Corridor</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="h-2 w-2 bg-cyan-400 rounded-full mt-2"></div>
                    <p className="text-sm text-gray-300">Increase train frequency on unaffected routes</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="h-2 w-2 bg-cyan-400 rounded-full mt-2"></div>
                    <p className="text-sm text-gray-300">Deploy additional staff for passenger management</p>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">Cost-Benefit Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-red-900/20 border border-red-800 rounded-lg">
              <div className="text-2xl font-bold text-red-400">
                ₹{results.metrics?.costImpact?.toLocaleString() || "1,25,000"}
              </div>
              <div className="text-sm text-red-300">Direct Cost Impact</div>
            </div>

            <div className="text-center p-4 bg-yellow-900/20 border border-yellow-800 rounded-lg">
              <div className="text-2xl font-bold text-yellow-400">
                ₹{((results.metrics?.costImpact || 125000) * 1.5).toLocaleString()}
              </div>
              <div className="text-sm text-yellow-300">Indirect Costs</div>
            </div>

            <div className="text-center p-4 bg-green-900/20 border border-green-800 rounded-lg">
              <div className="text-2xl font-bold text-green-400">
                ₹{((results.metrics?.costImpact || 125000) * 0.3).toLocaleString()}
              </div>
              <div className="text-sm text-green-300">Mitigation Savings</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
