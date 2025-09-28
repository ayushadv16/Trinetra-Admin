"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Zap, Brain, AlertTriangle, Clock, User, CheckCircle } from "lucide-react"
import type { AIDecision } from "@/lib/types"

export function ManualOverride() {
  const [pendingDecisions] = useState<AIDecision[]>([
    {
      decisionId: "ai_001",
      timestamp: "2024-01-15T10:30:00Z",
      algorithm: "Rolling Horizon CP-SAT",
      inputParameters: {
        trainCount: 15,
        delayThreshold: 5,
        optimizationWindow: 30,
      },
      recommendation: "Reroute Train NK-2847 via alternate track to reduce congestion",
      confidenceScore: 0.87,
      expectedImpact: "Reduce average delay by 2.3 minutes",
      status: "pending",
    },
    {
      decisionId: "ai_002",
      timestamp: "2024-01-15T10:28:00Z",
      algorithm: "Greedy Lookahead",
      inputParameters: {
        platformUtilization: 0.85,
        passengerLoad: 450,
      },
      recommendation: "Extend platform dwell time for Train SK-1234 by 30 seconds",
      confidenceScore: 0.92,
      expectedImpact: "Improve passenger boarding efficiency by 15%",
      status: "pending",
    },
    {
      decisionId: "ai_003",
      timestamp: "2024-01-15T10:25:00Z",
      algorithm: "Criticality Scoring",
      inputParameters: {
        connectionDependencies: 3,
        passengerCount: 280,
      },
      recommendation: "Prioritize Train CJ-9876 departure to maintain connections",
      confidenceScore: 0.94,
      expectedImpact: "Prevent cascade delays affecting 3 connecting services",
      status: "pending",
    },
  ])

  const [overrideReason, setOverrideReason] = useState("")
  const [overrideCategory, setOverrideCategory] = useState("")

  const handleApprove = (decisionId: string) => {
    console.log(`Approving AI decision: ${decisionId}`)
    // Implement approval logic
  }

  const handleReject = (decisionId: string) => {
    console.log(`Rejecting AI decision: ${decisionId}`, { category: overrideCategory, reason: overrideReason })
    // Implement rejection logic
  }

  const handleModify = (decisionId: string) => {
    console.log(`Modifying AI decision: ${decisionId}`)
    // Implement modification logic
  }

  const getConfidenceColor = (score: number) => {
    if (score >= 0.9) return "text-green-400"
    if (score >= 0.7) return "text-yellow-400"
    return "text-red-400"
  }

  const getConfidenceBg = (score: number) => {
    if (score >= 0.9) return "bg-green-500/20 border-green-500/30"
    if (score >= 0.7) return "bg-yellow-500/20 border-yellow-500/30"
    return "bg-red-500/20 border-red-500/30"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Manual Override Interface</h3>
            <p className="text-muted-foreground">Review and override AI decision recommendations</p>
          </div>

          <div className="flex items-center space-x-4">
            <Badge variant="outline" className="text-blue-400 border-blue-500/30">
              {pendingDecisions.filter((d) => d.status === "pending").length} Pending Decisions
            </Badge>
          </div>
        </div>
      </Card>

      {/* Pending AI Decisions */}
      <div className="space-y-4">
        {pendingDecisions.map((decision) => (
          <Card key={decision.decisionId} className="p-6 railway-glow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                <div className="mt-1">
                  <Brain className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-semibold text-foreground">AI Recommendation</h4>
                    <Badge variant="outline" className="text-xs">
                      {decision.algorithm}
                    </Badge>
                    <div className={`px-2 py-1 rounded text-xs border ${getConfidenceBg(decision.confidenceScore)}`}>
                      <span className={`font-medium ${getConfidenceColor(decision.confidenceScore)}`}>
                        {Math.round(decision.confidenceScore * 100)}% Confidence
                      </span>
                    </div>
                  </div>

                  <p className="text-foreground mb-3">{decision.recommendation}</p>

                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{new Date(decision.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="h-3 w-3" />
                      <span>{decision.expectedImpact}</span>
                    </div>
                  </div>

                  {/* Input Parameters */}
                  <div className="bg-muted/30 rounded-lg p-3 mb-4">
                    <h5 className="text-sm font-medium text-foreground mb-2">Input Parameters</h5>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                      {Object.entries(decision.inputParameters).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="text-muted-foreground capitalize">
                            {key.replace(/([A-Z])/g, " $1").toLowerCase()}:
                          </span>
                          <span className="text-foreground font-medium">{String(value)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  onClick={() => handleApprove(decision.decisionId)}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approve
                </Button>

                <Button size="sm" variant="outline" onClick={() => handleModify(decision.decisionId)}>
                  Modify
                </Button>

                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleReject(decision.decisionId)}
                  disabled={!overrideCategory || !overrideReason}
                >
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Reject
                </Button>
              </div>

              <Button size="sm" variant="ghost">
                Schedule Later
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Override Form */}
      <Card className="p-6 railway-glow">
        <div className="flex items-center space-x-2 mb-4">
          <Zap className="h-5 w-5 text-yellow-400" />
          <h4 className="text-lg font-semibold text-foreground">Override Configuration</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Override Category</label>
            <Select value={overrideCategory} onValueChange={setOverrideCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select override reason category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="safety_concern">Safety Concern</SelectItem>
                <SelectItem value="operational_priority">Operational Priority</SelectItem>
                <SelectItem value="maintenance_requirement">Maintenance Requirement</SelectItem>
                <SelectItem value="passenger_service">Passenger Service</SelectItem>
                <SelectItem value="external_constraint">External Constraint</SelectItem>
                <SelectItem value="system_limitation">System Limitation</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Detailed Reason</label>
            <Textarea
              placeholder="Provide detailed reasoning for the override..."
              value={overrideReason}
              onChange={(e) => setOverrideReason(e.target.value)}
              className="min-h-[80px]"
            />
          </div>
        </div>

        <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <div className="flex items-center space-x-2 text-blue-400">
            <User className="h-4 w-4" />
            <span className="text-sm font-medium">Supervisor Notification</span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Critical overrides will automatically notify supervisors and require additional approval.
          </p>
        </div>
      </Card>
    </div>
  )
}
