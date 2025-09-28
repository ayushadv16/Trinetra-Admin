"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import IRCTCConnector from "./IRCTCConnector"
import CSVUploader from "./CSVUploader"
import DataNormalizer from "./DataNormalizer"
import IntegrationStatus from "./IntegrationStatus"
import DataQuality from "./DataQuality"

export default function DataIntegration() {
  const [activeTab, setActiveTab] = useState("status")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-cyan-400">Data Integration</h2>
        <div className="flex items-center space-x-2">
          <div className="h-3 w-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-400">Live Data Active</span>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-gray-800 border-gray-700">
          <TabsTrigger value="status" className="data-[state=active]:bg-cyan-600">
            Integration Status
          </TabsTrigger>
          <TabsTrigger value="irctc" className="data-[state=active]:bg-cyan-600">
            IRCTC Connector
          </TabsTrigger>
          <TabsTrigger value="csv" className="data-[state=active]:bg-cyan-600">
            CSV Upload
          </TabsTrigger>
          <TabsTrigger value="normalizer" className="data-[state=active]:bg-cyan-600">
            Data Normalizer
          </TabsTrigger>
          <TabsTrigger value="quality" className="data-[state=active]:bg-cyan-600">
            Data Quality
          </TabsTrigger>
        </TabsList>

        <TabsContent value="status" className="space-y-6">
          <IntegrationStatus />
        </TabsContent>

        <TabsContent value="irctc" className="space-y-6">
          <IRCTCConnector />
        </TabsContent>

        <TabsContent value="csv" className="space-y-6">
          <CSVUploader />
        </TabsContent>

        <TabsContent value="normalizer" className="space-y-6">
          <DataNormalizer />
        </TabsContent>

        <TabsContent value="quality" className="space-y-6">
          <DataQuality />
        </TabsContent>
      </Tabs>
    </div>
  )
}
