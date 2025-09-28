"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Brain,
  Clock,
  TrendingUp,
  CheckCircle,
  XCircle,
  CalendarIcon,
  AlertTriangle,
  Zap,
  Users,
  MapPin,
} from "lucide-react"
import { useAIRecommendations, useAIMetrics } from "@/hooks/use-ai-engine"
import { format } from "date-fns"

export function DecisionDisplay() {
  const { recommendations, loading, approveRecommendation, rejectRecommendation, scheduleRecommendation } =
    useAIRecommendations()
  const metrics = useAIMetrics()
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [rejectReason, setRejectReason] = useState("")
  const [showRejectDialog, setShowRejectDialog] = useState<string | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "approved":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "executed":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "rejected":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "scheduled":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />
      case "approved":
        return <CheckCircle className="h-4 w-4" />
      case "executed":
        return <CheckCircle className="h-4 w-4" />
      case "rejected":
        return <XCircle className="h-4 w-4" />
      case "scheduled":
        return <CalendarIcon className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "bg-red-500/20 text-red-400 border-red-500/30 animate-pulse"
      case "high":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30"
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "low":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "routing":
        return <MapPin className="h-4 w-4" />
      case "scheduling":
        return <Clock className="h-4 w-4" />
      case "capacity":
        return <Users className="h-4 w-4" />
      case "maintenance":
        return <Zap className="h-4 w-4" />
      case "emergency":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <Brain className="h-4 w-4" />
    }
  }

  const getConfidenceColor = (score: number) => {
    if (score >= 0.9) return "text-green-400"
    if (score >= 0.7) return "text-yellow-400"
    return "text-red-400"
  }

  const handleApprove = (id: string) => {
    approveRecommendation(id)
  }

  const handleReject = (id: string) => {
    rejectRecommendation(id, rejectReason)
    setShowRejectDialog(null)
    setRejectReason("")
  }

  const handleSchedule = (id: string) => {
    if (selectedDate) {
      scheduleRecommendation(id, selectedDate)
      setSelectedDate(undefined)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex items-center space-x-2">
          <div className="h-4 w-4 bg-primary rounded-full animate-pulse"></div>
          <span className="text-muted-foreground">Loading AI recommendations...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Live Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="h-4 w-4 text-yellow-400" />
            <span className="text-sm text-muted-foreground">Pending</span>
          </div>
          <div className="text-2xl font-bold text-foreground">
            {recommendations.filter((d) => d.status === "pending").length}
          </div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="h-4 w-4 text-green-400" />
            <span className="text-sm text-muted-foreground">Executed</span>
          </div>
          <div className="text-2xl font-bold text-foreground">
            {recommendations.filter((d) => d.status === "executed").length}
          </div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <Brain className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-muted-foreground">Avg Confidence</span>
          </div>
          <div className="text-2xl font-bold text-foreground">{Math.round(metrics.averageConfidence * 100)}%</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="h-4 w-4 text-purple-400" />
            <span className="text-sm text-muted-foreground">Success Rate</span>
          </div>
          <div className="text-2xl font-bold text-foreground">{Math.round(metrics.successRate * 100)}%</div>
        </Card>

        <Card className="p-4 railway-glow">
          <div className="flex items-center space-x-2 mb-2">
            <Zap className="h-4 w-4 text-orange-400" />
            <span className="text-sm text-muted-foreground">Cost Savings</span>
          </div>
          <div className="text-2xl font-bold text-foreground">${metrics.costSavings.toLocaleString()}</div>
        </Card>
      </div>

      {/* Real-time Recommendations */}
      <div className="space-y-4">
        {recommendations.length === 0 ? (
          <Card className="p-8 text-center railway-glow">
            <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">AI Engine Analyzing</h3>
            <p className="text-muted-foreground">
              The AI engine is analyzing network conditions and will generate recommendations shortly.
            </p>
          </Card>
        ) : (
          recommendations.map((recommendation) => (
            <Card key={recommendation.id} className="p-6 railway-glow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3 flex-1">
                  <div className="mt-1">{getTypeIcon(recommendation.type)}</div>

                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-foreground">{recommendation.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {recommendation.algorithm}
                      </Badge>
                      <Badge variant="outline" className={`text-xs ${getPriorityColor(recommendation.priority)}`}>
                        {recommendation.priority.toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className={`text-xs ${getStatusColor(recommendation.status)}`}>
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(recommendation.status)}
                          <span>{recommendation.status.toUpperCase()}</span>
                        </div>
                      </Badge>
                    </div>

                    <p className="text-foreground mb-3">{recommendation.description}</p>

                    <div className="flex items-center space-x-4 mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">Confidence:</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={recommendation.confidence * 100} className="w-20 h-2" />
                          <span className={`text-sm font-medium ${getConfidenceColor(recommendation.confidence)}`}>
                            {Math.round(recommendation.confidence * 100)}%
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{format(recommendation.timestamp, "HH:mm:ss")}</span>
                      </div>

                      {recommendation.scheduledFor && (
                        <div className="flex items-center space-x-1 text-sm text-purple-400">
                          <CalendarIcon className="h-3 w-3" />
                          <span>Scheduled: {format(recommendation.scheduledFor, "MMM dd, HH:mm")}</span>
                        </div>
                      )}
                    </div>

                    <div className="bg-muted/30 rounded-lg p-3 mb-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <TrendingUp className="h-4 w-4 text-green-400" />
                        <span className="text-sm font-medium text-foreground">Expected Impact</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{recommendation.impact}</p>
                    </div>

                    {/* Reasoning */}
                    <div className="bg-muted/20 rounded-lg p-3 mb-4">
                      <h5 className="text-sm font-medium text-foreground mb-2">AI Reasoning</h5>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {recommendation.reasoning.map((reason, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <span className="text-primary">•</span>
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Alternatives */}
                    {recommendation.alternatives.length > 0 && (
                      <div className="bg-muted/20 rounded-lg p-3 mb-4">
                        <h5 className="text-sm font-medium text-foreground mb-2">Alternative Options</h5>
                        <div className="space-y-2">
                          {recommendation.alternatives.map((alt, index) => (
                            <div key={index} className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">{alt.description}</span>
                              <div className="flex items-center space-x-2">
                                <Progress value={alt.confidence * 100} className="w-16 h-1" />
                                <span className={`font-medium ${getConfidenceColor(alt.confidence)}`}>
                                  {Math.round(alt.confidence * 100)}%
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Affected Elements */}
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      {recommendation.affectedTrains.length > 0 && (
                        <div>
                          <span className="text-muted-foreground">Affected Trains:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {recommendation.affectedTrains.map((train) => (
                              <Badge key={train} variant="outline" className="text-xs">
                                {train}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      {recommendation.affectedSections.length > 0 && (
                        <div>
                          <span className="text-muted-foreground">Affected Sections:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {recommendation.affectedSections.map((section) => (
                              <Badge key={section} variant="outline" className="text-xs">
                                {section}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Action Buttons */}
              {recommendation.status === "pending" && (
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      onClick={() => handleApprove(recommendation.id)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Approve & Execute
                    </Button>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline">
                          Modify Parameters
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Modify Recommendation Parameters</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <p className="text-sm text-muted-foreground">
                            Adjust the parameters for this recommendation before execution.
                          </p>
                          {/* Parameter modification UI would go here */}
                          <div className="flex justify-end space-x-2">
                            <Button variant="outline" size="sm">
                              Cancel
                            </Button>
                            <Button size="sm" onClick={() => handleApprove(recommendation.id)}>
                              Apply & Execute
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <Dialog
                      open={showRejectDialog === recommendation.id}
                      onOpenChange={(open) => !open && setShowRejectDialog(null)}
                    >
                      <DialogTrigger asChild>
                        <Button size="sm" variant="destructive" onClick={() => setShowRejectDialog(recommendation.id)}>
                          <XCircle className="h-4 w-4 mr-2" />
                          Reject
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Reject Recommendation</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <p className="text-sm text-muted-foreground">
                            Please provide a reason for rejecting this recommendation to improve future AI decisions.
                          </p>
                          <Textarea
                            placeholder="Reason for rejection..."
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                          />
                          <div className="flex justify-end space-x-2">
                            <Button variant="outline" size="sm" onClick={() => setShowRejectDialog(null)}>
                              Cancel
                            </Button>
                            <Button size="sm" variant="destructive" onClick={() => handleReject(recommendation.id)}>
                              Reject
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  <Popover>
                    <PopoverTrigger asChild>
                      <Button size="sm" variant="ghost">
                        <CalendarIcon className="h-4 w-4 mr-2" />
                        Schedule Later
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="end">
                      <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} initialFocus />
                      <div className="p-3 border-t">
                        <Button
                          size="sm"
                          className="w-full"
                          onClick={() => handleSchedule(recommendation.id)}
                          disabled={!selectedDate}
                        >
                          Schedule for {selectedDate ? format(selectedDate, "MMM dd") : "Selected Date"}
                        </Button>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              )}

              {recommendation.status === "approved" && (
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center space-x-2 text-blue-400">
                    <div className="h-2 w-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <span className="text-sm">Executing recommendation...</span>
                  </div>
                </div>
              )}

              {recommendation.status === "executed" && (
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center space-x-2 text-green-400">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm">Successfully executed</span>
                  </div>
                </div>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
