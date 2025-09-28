"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, TrendingUp, TrendingDown, Users, DollarSign, Clock, Zap } from "lucide-react"

interface ImpactAssessmentProps {
  results: any
  scenario: any
}

export default function ImpactAssessment({ results, scenario }: ImpactAssessmentProps) {
  if (!results || !scenario) {
    return (
      <Card className="bg-gray-900 border-gray-800">
        <CardContent className="p-12 text-center">
          <AlertTriangle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Impact Data Available</h3>
          <p className="text-gray-400">Run a simulation to see detailed impact assessment and analysis.</p>
        </CardContent>
      </Card>
    )
  }

  const sectionImpacts = [
    {
      name: "North Corridor",
      delayIncrease: 25,
      throughputLoss: 15,
      passengersAffected: 3200,
      costImpact: 45000,
      severity: "high",
      recoveryTime: 120,
    },
    {
      name: "South Corridor",
      delayIncrease: 12,
      throughputLoss: 8,
      passengersAffected: 1800,
      costImpact: 22000,
      severity: "medium",
      recoveryTime: 75,
    },
    {
      name: "Central Junction",
      delayIncrease: 45,
      throughputLoss: 30,
      passengersAffected: 3500,
      costImpact: 58000,
      severity: "critical",
      recoveryTime: 180,
    },
  ]

  const operationalMetrics = [
    {
      metric: "Service Reliability",
      before: 94.2,
      after: 76.8,
      impact: -17.4,
      unit: "%",
    },
    {
      metric: "Average Journey Time",
      before: 28.5,
      after: 35.2,
      impact: +6.7,
      unit: "min",
    },
    {
      metric: "Platform Utilization",
      before: 78.3,
      after: 92.1,
      impact: +13.8,
      unit: "%",
    },
    {
      metric: "Energy Efficiency",
      before: 85.7,
      after: 79.2,
      impact: -6.5,
      unit: "%",
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "text-red-400"
      case "high":
        return "text-orange-400"
      case "medium":
        return "text-yellow-400"
      case "low":
        return "text-green-400"
      default:
        return "text-gray-400"
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return <Badge variant="destructive">Critical</Badge>
      case "high":
        return <Badge className="bg-red-600 text-red-100">High</Badge>
      case "medium":
        return <Badge className="bg-yellow-600 text-yellow-100">Medium</Badge>
      case "low":
        return <Badge className="bg-green-600 text-green-100">Low</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white">Impact Assessment</h3>
          <p className="text-gray-400 text-sm">Comprehensive analysis for: {scenario.name}</p>
        </div>
        <Badge className="bg-cyan-600 text-cyan-100">Overall Impact: High</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-red-900/20 border-red-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-red-400">8,500</div>
                <div className="text-sm text-red-300">Passengers Affected</div>
              </div>
              <Users className="h-8 w-8 text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-900/20 border-orange-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-orange-400">₹1.25L</div>
                <div className="text-sm text-orange-300">Financial Impact</div>
              </div>
              <DollarSign className="h-8 w-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-yellow-900/20 border-yellow-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-yellow-400">145min</div>
                <div className="text-sm text-yellow-300">Recovery Time</div>
              </div>
              <Clock className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-cyan-900/20 border-cyan-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-cyan-400">18.2%</div>
                <div className="text-sm text-cyan-300">Capacity Loss</div>
              </div>
              <Zap className="h-8 w-8 text-cyan-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">Section-wise Impact Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {sectionImpacts.map((section, index) => (
              <div key={index} className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-medium text-white">{section.name}</h4>
                  {getSeverityBadge(section.severity)}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Delay Increase</div>
                    <div className={`text-xl font-bold ${getSeverityColor(section.severity)}`}>
                      +{section.delayIncrease}min
                    </div>
                    <Progress value={(section.delayIncrease / 60) * 100} className="h-2 mt-2" />
                  </div>

                  <div>
                    <div className="text-sm text-gray-400 mb-1">Throughput Loss</div>
                    <div className={`text-xl font-bold ${getSeverityColor(section.severity)}`}>
                      -{section.throughputLoss}%
                    </div>
                    <Progress value={section.throughputLoss} className="h-2 mt-2" />
                  </div>

                  <div>
                    <div className="text-sm text-gray-400 mb-1">Passengers</div>
                    <div className={`text-xl font-bold ${getSeverityColor(section.severity)}`}>
                      {section.passengersAffected.toLocaleString()}
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-gray-400 mb-1">Cost Impact</div>
                    <div className={`text-xl font-bold ${getSeverityColor(section.severity)}`}>
                      ₹{(section.costImpact / 1000).toFixed(0)}K
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm text-gray-400">Estimated Recovery Time: {section.recoveryTime} minutes</span>
                  <div className="flex items-center space-x-2">
                    {section.severity === "critical" && <AlertTriangle className="h-4 w-4 text-red-400" />}
                    <span className={`text-sm font-medium ${getSeverityColor(section.severity)}`}>
                      {section.severity.charAt(0).toUpperCase() + section.severity.slice(1)} Impact
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">Operational Metrics Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {operationalMetrics.map((metric, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-white mb-2">{metric.metric}</h4>
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <div className="text-sm text-gray-400">Before</div>
                      <div className="text-lg font-bold text-green-400">
                        {metric.before}
                        {metric.unit}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-400">After</div>
                      <div className="text-lg font-bold text-red-400">
                        {metric.after}
                        {metric.unit}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2">
                    {metric.impact > 0 ? (
                      <TrendingUp className="h-4 w-4 text-red-400" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-400" />
                    )}
                    <span className="text-lg font-bold text-red-400">
                      {metric.impact > 0 ? "+" : ""}
                      {metric.impact}
                      {metric.unit}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Risk Assessment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Cascading Failure Risk</span>
                <Badge variant="destructive">High</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Passenger Safety Risk</span>
                <Badge className="bg-yellow-600 text-yellow-100">Medium</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Service Recovery Risk</span>
                <Badge className="bg-yellow-600 text-yellow-100">Medium</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Reputation Impact</span>
                <Badge variant="destructive">High</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Mitigation Effectiveness</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Emergency Rerouting</span>
                  <span className="text-green-400">85% Effective</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Additional Staff Deployment</span>
                  <span className="text-green-400">72% Effective</span>
                </div>
                <Progress value={72} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Backup Power Systems</span>
                  <span className="text-green-400">95% Effective</span>
                </div>
                <Progress value={95} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Passenger Communication</span>
                  <span className="text-yellow-400">60% Effective</span>
                </div>
                <Progress value={60} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
