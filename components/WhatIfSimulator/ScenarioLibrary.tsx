"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Play, Copy, Trash2, Star, Clock, AlertTriangle, Train, Cloud } from "lucide-react"

interface ScenarioLibraryProps {
  onScenarioLoad: (scenario: any) => void
}

const savedScenarios = [
  {
    id: "1",
    name: "Morning Rush Signal Failure",
    description: "Signal system failure during peak morning hours at Central Junction",
    category: "Infrastructure Disruption",
    events: 2,
    lastRun: "2024-01-15",
    rating: 4.5,
    runs: 12,
    avgImpact: "High",
    tags: ["peak-hours", "signal-failure", "central-junction"],
    favorite: true,
    events_detail: [
      {
        id: "e1",
        type: "disruption",
        category: "Signal Failure",
        description: "Primary signal system offline at Central Junction",
        startTime: "08:30",
        duration: 120,
        severity: 8,
        affectedSections: ["Central Junction"],
      },
      {
        id: "e2",
        type: "operational",
        category: "Demand Surge",
        description: "Morning rush hour passenger load",
        startTime: "08:00",
        duration: 180,
        severity: 6,
        affectedSections: ["North Corridor", "South Corridor", "Central Junction"],
      },
    ],
  },
  {
    id: "2",
    name: "Heavy Rain Impact",
    description: "Severe weather conditions affecting multiple sections",
    category: "Environmental Factor",
    events: 3,
    lastRun: "2024-01-12",
    rating: 4.2,
    runs: 8,
    avgImpact: "Medium",
    tags: ["weather", "rain", "multi-section"],
    favorite: false,
    events_detail: [
      {
        id: "e3",
        type: "environmental",
        category: "Heavy Rain",
        description: "Severe rainfall affecting visibility and track conditions",
        startTime: "14:00",
        duration: 240,
        severity: 7,
        affectedSections: ["North Corridor", "South Corridor"],
      },
    ],
  },
  {
    id: "3",
    name: "Track Maintenance Window",
    description: "Scheduled maintenance on North Corridor during off-peak hours",
    category: "Operational Scenario",
    events: 1,
    lastRun: "2024-01-10",
    rating: 3.8,
    runs: 15,
    avgImpact: "Low",
    tags: ["maintenance", "scheduled", "north-corridor"],
    favorite: false,
    events_detail: [
      {
        id: "e4",
        type: "operational",
        category: "Maintenance Window",
        description: "Scheduled track maintenance reducing capacity",
        startTime: "02:00",
        duration: 360,
        severity: 4,
        affectedSections: ["North Corridor"],
      },
    ],
  },
  {
    id: "4",
    name: "Power Outage Emergency",
    description: "Complete power failure affecting Central Junction operations",
    category: "Infrastructure Disruption",
    events: 2,
    lastRun: "2024-01-08",
    rating: 4.7,
    runs: 6,
    avgImpact: "Critical",
    tags: ["power-outage", "emergency", "critical"],
    favorite: true,
    events_detail: [
      {
        id: "e5",
        type: "disruption",
        category: "Power Outage",
        description: "Complete electrical system failure",
        startTime: "16:30",
        duration: 90,
        severity: 9,
        affectedSections: ["Central Junction"],
      },
    ],
  },
  {
    id: "5",
    name: "Weekend Service Reduction",
    description: "Reduced service frequency during weekend operations",
    category: "Operational Scenario",
    events: 1,
    lastRun: "2024-01-07",
    rating: 3.5,
    runs: 20,
    avgImpact: "Low",
    tags: ["weekend", "service-reduction", "operational"],
    favorite: false,
    events_detail: [
      {
        id: "e6",
        type: "operational",
        category: "Service Cancellation",
        description: "Reduced train frequency for weekend operations",
        startTime: "10:00",
        duration: 480,
        severity: 3,
        affectedSections: ["North Corridor", "South Corridor"],
      },
    ],
  },
]

export default function ScenarioLibrary({ onScenarioLoad }: ScenarioLibraryProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [sortBy, setSortBy] = useState("recent")

  const getEventIcon = (category: string) => {
    if (category.includes("Disruption")) return <AlertTriangle className="h-4 w-4 text-red-400" />
    if (category.includes("Environmental")) return <Cloud className="h-4 w-4 text-yellow-400" />
    return <Train className="h-4 w-4 text-blue-400" />
  }

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case "Critical":
        return <Badge variant="destructive">Critical</Badge>
      case "High":
        return <Badge className="bg-red-600 text-red-100">High</Badge>
      case "Medium":
        return <Badge className="bg-yellow-600 text-yellow-100">Medium</Badge>
      case "Low":
        return <Badge className="bg-green-600 text-green-100">Low</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const filteredScenarios = savedScenarios
    .filter((scenario) => {
      const matchesSearch =
        scenario.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scenario.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scenario.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesCategory = categoryFilter === "all" || scenario.category === categoryFilter
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.lastRun).getTime() - new Date(a.lastRun).getTime()
        case "rating":
          return b.rating - a.rating
        case "runs":
          return b.runs - a.runs
        case "name":
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

  const loadScenario = (scenario: any) => {
    const formattedScenario = {
      id: scenario.id,
      name: scenario.name,
      description: scenario.description,
      events: scenario.events_detail,
      createdAt: scenario.lastRun,
      status: "loaded",
    }
    onScenarioLoad(formattedScenario)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search scenarios, tags, or descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-gray-800 border-gray-700"
            />
          </div>
        </div>

        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full md:w-48 bg-gray-800 border-gray-700">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-gray-700">
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Infrastructure Disruption">Infrastructure Disruption</SelectItem>
            <SelectItem value="Operational Scenario">Operational Scenario</SelectItem>
            <SelectItem value="Environmental Factor">Environmental Factor</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full md:w-40 bg-gray-800 border-gray-700">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-gray-700">
            <SelectItem value="recent">Most Recent</SelectItem>
            <SelectItem value="rating">Highest Rated</SelectItem>
            <SelectItem value="runs">Most Used</SelectItem>
            <SelectItem value="name">Name A-Z</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredScenarios.map((scenario) => (
          <Card key={scenario.id} className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-colors">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  {getEventIcon(scenario.category)}
                  <div>
                    <CardTitle className="text-white text-lg flex items-center space-x-2">
                      <span>{scenario.name}</span>
                      {scenario.favorite && <Star className="h-4 w-4 text-yellow-400 fill-current" />}
                    </CardTitle>
                    <p className="text-gray-400 text-sm mt-1">{scenario.description}</p>
                  </div>
                </div>
                {getImpactBadge(scenario.avgImpact)}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                  <span className="text-gray-400">
                    <Clock className="h-4 w-4 inline mr-1" />
                    {scenario.events} events
                  </span>
                  <span className="text-gray-400">{scenario.runs} runs</span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-gray-400">{scenario.rating}</span>
                  </div>
                </div>
                <span className="text-gray-500">Last run: {scenario.lastRun}</span>
              </div>

              <div className="flex flex-wrap gap-1">
                {scenario.tags.map((tag, index) => (
                  <Badge key={index} className="bg-gray-700 text-gray-300 text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex justify-between items-center pt-2">
                <Button onClick={() => loadScenario(scenario)} className="bg-cyan-600 hover:bg-cyan-700">
                  <Play className="h-4 w-4 mr-2" />
                  Load Scenario
                </Button>

                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-400 hover:text-red-300 bg-transparent">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredScenarios.length === 0 && (
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="p-12 text-center">
            <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No Scenarios Found</h3>
            <p className="text-gray-400">Try adjusting your search terms or filters to find scenarios.</p>
          </CardContent>
        </Card>
      )}

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">Library Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-cyan-400">{savedScenarios.length}</div>
              <div className="text-sm text-gray-400">Total Scenarios</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">
                {savedScenarios.filter((s) => s.favorite).length}
              </div>
              <div className="text-sm text-gray-400">Favorites</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">
                {savedScenarios.reduce((sum, s) => sum + s.runs, 0)}
              </div>
              <div className="text-sm text-gray-400">Total Runs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">
                {(savedScenarios.reduce((sum, s) => sum + s.rating, 0) / savedScenarios.length).toFixed(1)}
              </div>
              <div className="text-sm text-gray-400">Avg Rating</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
