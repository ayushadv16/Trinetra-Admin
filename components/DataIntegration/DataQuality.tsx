"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, AlertTriangle, XCircle, RefreshCw, TrendingUp, TrendingDown } from "lucide-react"

const qualityMetrics = [
  {
    metric: "Data Completeness",
    score: 94.2,
    status: "good",
    trend: "up",
    description: "Percentage of records with all required fields populated",
    issues: 312,
    total: 5520,
  },
  {
    metric: "Data Accuracy",
    score: 87.8,
    status: "warning",
    trend: "down",
    description: "Percentage of records with valid data formats and values",
    issues: 674,
    total: 5520,
  },
  {
    metric: "Data Consistency",
    score: 96.1,
    status: "good",
    trend: "up",
    description: "Consistency across different data sources",
    issues: 215,
    total: 5520,
  },
  {
    metric: "Data Freshness",
    score: 78.5,
    status: "warning",
    trend: "down",
    description: "Percentage of records updated within acceptable timeframe",
    issues: 1187,
    total: 5520,
  },
]

const dataIssues = [
  {
    id: 1,
    type: "Missing Data",
    severity: "high",
    count: 156,
    description: "Train departure times missing in suburban data",
    affectedSources: ["CSV Upload"],
    suggestedAction: "Request complete schedule data from source",
  },
  {
    id: 2,
    type: "Format Inconsistency",
    severity: "medium",
    count: 89,
    description: "Station codes in different formats (3-letter vs 4-letter)",
    affectedSources: ["IRCTC API", "CSV Upload"],
    suggestedAction: "Implement standardization rules",
  },
  {
    id: 3,
    type: "Duplicate Records",
    severity: "low",
    count: 23,
    description: "Duplicate train entries from multiple sources",
    affectedSources: ["IRCTC API", "Signal System"],
    suggestedAction: "Enable deduplication logic",
  },
  {
    id: 4,
    type: "Stale Data",
    severity: "high",
    count: 445,
    description: "Train status not updated for over 30 minutes",
    affectedSources: ["Signal System"],
    suggestedAction: "Check data source connectivity",
  },
]

const getScoreColor = (score: number) => {
  if (score >= 90) return "text-green-400"
  if (score >= 70) return "text-yellow-400"
  return "text-red-400"
}

const getScoreBackground = (score: number) => {
  if (score >= 90) return "bg-green-600"
  if (score >= 70) return "bg-yellow-600"
  return "bg-red-600"
}

const getSeverityBadge = (severity: string) => {
  switch (severity) {
    case "high":
      return <Badge variant="destructive">High</Badge>
    case "medium":
      return <Badge className="bg-yellow-600 text-yellow-100">Medium</Badge>
    case "low":
      return <Badge variant="secondary">Low</Badge>
    default:
      return <Badge variant="outline">Unknown</Badge>
  }
}

export default function DataQuality() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white">Data Quality Overview</h3>
          <p className="text-gray-400 text-sm">Real-time monitoring of data quality across all sources</p>
        </div>
        <Button variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh Analysis
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {qualityMetrics.map((metric, index) => (
          <Card key={index} className="bg-gray-900 border-gray-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">{metric.metric}</span>
                {metric.trend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-green-400" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-400" />
                )}
              </div>
              <div className={`text-2xl font-bold ${getScoreColor(metric.score)}`}>{metric.score}%</div>
              <Progress value={metric.score} className="mt-2 h-2" />
              <div className="text-xs text-gray-500 mt-2">
                {metric.issues} issues of {metric.total} records
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Quality Score Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {qualityMetrics.map((metric, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">{metric.metric}</span>
                    <span className={`text-sm font-medium ${getScoreColor(metric.score)}`}>{metric.score}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${getScoreBackground(metric.score)}`}
                      style={{ width: `${metric.score}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500">{metric.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Overall Quality Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-6xl font-bold text-yellow-400 mb-2">89.2</div>
              <div className="text-lg text-gray-400 mb-4">Overall Quality Score</div>
              <Badge className="bg-yellow-600 text-yellow-100 mb-4">Good</Badge>
              <p className="text-sm text-gray-400">
                Based on completeness, accuracy, consistency, and freshness metrics
              </p>
            </div>
            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Target Score</span>
                <span className="text-white">95%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Improvement Needed</span>
                <span className="text-cyan-400">+5.8%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">Data Quality Issues</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dataIssues.map((issue) => (
              <div key={issue.id} className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium text-white">{issue.type}</h4>
                      {getSeverityBadge(issue.severity)}
                      <Badge variant="outline">{issue.count} records</Badge>
                    </div>
                    <p className="text-sm text-gray-400 mb-2">{issue.description}</p>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-xs text-gray-500">Affected sources:</span>
                      {issue.affectedSources.map((source, index) => (
                        <Badge key={index} className="bg-gray-700 text-gray-300 text-xs">
                          {source}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-xs text-cyan-400">{issue.suggestedAction}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      Fix
                    </Button>
                    <Button variant="ghost" size="sm">
                      Ignore
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-400">5,487</div>
                <div className="text-sm text-green-300">Valid Records</div>
              </div>
              <CheckCircle className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-yellow-400">713</div>
                <div className="text-sm text-yellow-300">Issues Found</div>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-red-400">33</div>
                <div className="text-sm text-red-300">Critical Errors</div>
              </div>
              <XCircle className="h-8 w-8 text-red-400" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
