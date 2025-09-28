"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ScenarioBuilder from "./ScenarioBuilder"
import SimulationEngine from "./SimulationEngine"
import ResultsAnalysis from "./ResultsAnalysis"
import ScenarioLibrary from "./ScenarioLibrary"
import ImpactAssessment from "./ImpactAssessment"

export default function WhatIfSimulator() {
  const [activeTab, setActiveTab] = useState("builder")
  const [currentScenario, setCurrentScenario] = useState<any>(null)
  const [simulationResults, setSimulationResults] = useState<any>(null)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-cyan-400">What-If Simulator</h2>
        <div className="flex items-center space-x-2">
          <div className="h-3 w-3 bg-blue-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-400">Simulation Ready</span>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-gray-800 border-gray-700">
          <TabsTrigger value="builder" className="data-[state=active]:bg-cyan-600">
            Scenario Builder
          </TabsTrigger>
          <TabsTrigger value="engine" className="data-[state=active]:bg-cyan-600">
            Simulation Engine
          </TabsTrigger>
          <TabsTrigger value="results" className="data-[state=active]:bg-cyan-600">
            Results Analysis
          </TabsTrigger>
          <TabsTrigger value="library" className="data-[state=active]:bg-cyan-600">
            Scenario Library
          </TabsTrigger>
          <TabsTrigger value="impact" className="data-[state=active]:bg-cyan-600">
            Impact Assessment
          </TabsTrigger>
        </TabsList>

        <TabsContent value="builder" className="space-y-6">
          <ScenarioBuilder onScenarioCreate={setCurrentScenario} currentScenario={currentScenario} />
        </TabsContent>

        <TabsContent value="engine" className="space-y-6">
          <SimulationEngine scenario={currentScenario} onResultsGenerated={setSimulationResults} />
        </TabsContent>

        <TabsContent value="results" className="space-y-6">
          <ResultsAnalysis results={simulationResults} scenario={currentScenario} />
        </TabsContent>

        <TabsContent value="library" className="space-y-6">
          <ScenarioLibrary onScenarioLoad={setCurrentScenario} />
        </TabsContent>

        <TabsContent value="impact" className="space-y-6">
          <ImpactAssessment results={simulationResults} scenario={currentScenario} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
