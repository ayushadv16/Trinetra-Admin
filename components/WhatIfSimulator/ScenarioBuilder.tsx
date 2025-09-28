"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Plus, X, Save, Play, AlertTriangle, Train, Zap, Cloud } from "lucide-react"

interface ScenarioEvent {
  id: string
  type: "disruption" | "operational" | "environmental"
  category: string
  description: string
  startTime: string
  duration: number
  severity: number
  affectedSections: string[]
  parameters: Record<string, any>
}

interface ScenarioBuilderProps {
  onScenarioCreate: (scenario: any) => void
  currentScenario: any
}

export default function ScenarioBuilder({ onScenarioCreate, currentScenario }: ScenarioBuilderProps) {
  const [scenarioName, setScenarioName] = useState("")
  const [scenarioDescription, setScenarioDescription] = useState("")
  const [events, setEvents] = useState<ScenarioEvent[]>([])
  const [newEvent, setNewEvent] = useState<Partial<ScenarioEvent>>({
    type: "disruption",
    category: "",
    description: "",
    startTime: "09:00",
    duration: 60,
    severity: 5,
    affectedSections: [],
  })

  const eventCategories = {
    disruption: ["Track Blockage", "Signal Failure", "Train Breakdown", "Power Outage", "Infrastructure Damage"],
    operational: ["Demand Surge", "Schedule Change", "Service Cancellation", "Express Service", "Maintenance Window"],
    environmental: ["Heavy Rain", "Fog", "Extreme Heat", "Snow", "Emergency Services"],
  }

  const sections = ["North Corridor", "South Corridor", "Central Junction"]

  const addEvent = () => {
    if (!newEvent.category || !newEvent.description) return

    const event: ScenarioEvent = {
      id: Math.random().toString(36).substr(2, 9),
      type: newEvent.type as "disruption" | "operational" | "environmental",
      category: newEvent.category!,
      description: newEvent.description!,
      startTime: newEvent.startTime || "09:00",
      duration: newEvent.duration || 60,
      severity: newEvent.severity || 5,
      affectedSections: newEvent.affectedSections || [],
      parameters: {},
    }

    setEvents([...events, event])
    setNewEvent({
      type: "disruption",
      category: "",
      description: "",
      startTime: "09:00",
      duration: 60,
      severity: 5,
      affectedSections: [],
    })
  }

  const removeEvent = (id: string) => {
    setEvents(events.filter((e) => e.id !== id))
  }

  const saveScenario = () => {
    const scenario = {
      id: Math.random().toString(36).substr(2, 9),
      name: scenarioName,
      description: scenarioDescription,
      events,
      createdAt: new Date().toISOString(),
      status: "draft",
    }
    onScenarioCreate(scenario)
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case "disruption":
        return <AlertTriangle className="h-4 w-4 text-red-400" />
      case "operational":
        return <Train className="h-4 w-4 text-blue-400" />
      case "environmental":
        return <Cloud className="h-4 w-4 text-yellow-400" />
      default:
        return <Zap className="h-4 w-4 text-gray-400" />
    }
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">Scenario Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Scenario Name</label>
              <Input
                placeholder="Enter scenario name..."
                value={scenarioName}
                onChange={(e) => setScenarioName(e.target.value)}
                className="bg-gray-800 border-gray-700"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Description</label>
              <Input
                placeholder="Brief description..."
                value={scenarioDescription}
                onChange={(e) => setScenarioDescription(e.target.value)}
                className="bg-gray-800 border-gray-700"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">Add Event</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Event Type</label>
              <Select
                value={newEvent.type}
                onValueChange={(value) => setNewEvent({ ...newEvent, type: value as any, category: "" })}
              >
                <SelectTrigger className="bg-gray-800 border-gray-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="disruption">Infrastructure Disruption</SelectItem>
                  <SelectItem value="operational">Operational Scenario</SelectItem>
                  <SelectItem value="environmental">Environmental Factor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">Category</label>
              <Select
                value={newEvent.category}
                onValueChange={(value) => setNewEvent({ ...newEvent, category: value })}
              >
                <SelectTrigger className="bg-gray-800 border-gray-700">
                  <SelectValue placeholder="Select category..." />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {newEvent.type &&
                    eventCategories[newEvent.type as keyof typeof eventCategories]?.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">Start Time</label>
              <Input
                type="time"
                value={newEvent.startTime}
                onChange={(e) => setNewEvent({ ...newEvent, startTime: e.target.value })}
                className="bg-gray-800 border-gray-700"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-2 block">Event Description</label>
            <Input
              placeholder="Describe the event..."
              value={newEvent.description}
              onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
              className="bg-gray-800 border-gray-700"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Duration: {newEvent.duration} minutes</label>
              <Slider
                value={[newEvent.duration || 60]}
                onValueChange={(value) => setNewEvent({ ...newEvent, duration: value[0] })}
                max={480}
                min={15}
                step={15}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">Severity: {newEvent.severity}/10</label>
              <Slider
                value={[newEvent.severity || 5]}
                onValueChange={(value) => setNewEvent({ ...newEvent, severity: value[0] })}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-2 block">Affected Sections</label>
            <div className="flex flex-wrap gap-2">
              {sections.map((section) => (
                <Button
                  key={section}
                  variant={newEvent.affectedSections?.includes(section) ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    const current = newEvent.affectedSections || []
                    const updated = current.includes(section)
                      ? current.filter((s) => s !== section)
                      : [...current, section]
                    setNewEvent({ ...newEvent, affectedSections: updated })
                  }}
                  className="text-xs"
                >
                  {section}
                </Button>
              ))}
            </div>
          </div>

          <Button onClick={addEvent} className="bg-cyan-600 hover:bg-cyan-700">
            <Plus className="h-4 w-4 mr-2" />
            Add Event
          </Button>
        </CardContent>
      </Card>

      {events.length > 0 && (
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Scenario Events ({events.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700"
                >
                  <div className="flex items-center space-x-4">
                    {getEventIcon(event.type)}
                    <div>
                      <h4 className="font-medium text-white">{event.category}</h4>
                      <p className="text-sm text-gray-400">{event.description}</p>
                      <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                        <span>Start: {event.startTime}</span>
                        <span>Duration: {event.duration}min</span>
                        <span>Severity: {event.severity}/10</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {event.affectedSections.map((section) => (
                          <Badge key={section} className="bg-gray-700 text-gray-300 text-xs">
                            {section}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeEvent(event.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end space-x-4">
        <Button variant="outline" onClick={saveScenario} disabled={!scenarioName || events.length === 0}>
          <Save className="h-4 w-4 mr-2" />
          Save Scenario
        </Button>
        <Button
          onClick={saveScenario}
          disabled={!scenarioName || events.length === 0}
          className="bg-green-600 hover:bg-green-700"
        >
          <Play className="h-4 w-4 mr-2" />
          Create & Run
        </Button>
      </div>
    </div>
  )
}
