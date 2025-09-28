"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useIRCTCApi } from "@/hooks/use-irctc-api"
import { Search, Train, MapPin, Clock, RefreshCw } from "lucide-react"

export default function IRCTCConnector() {
  const [stationQuery, setStationQuery] = useState("")
  const [trainNumber, setTrainNumber] = useState("")
  const [fromStation, setFromStation] = useState("")
  const [toStation, setToStation] = useState("")

  const { searchStation, getTrainStatus, getTrainsBetweenStations, loading, error } = useIRCTCApi()

  const [searchResults, setSearchResults] = useState<any>(null)
  const [trainStatus, setTrainStatus] = useState<any>(null)
  const [trainRoutes, setTrainRoutes] = useState<any>(null)

  const handleStationSearch = async () => {
    if (!stationQuery.trim()) return
    const result = await searchStation(stationQuery)
    setSearchResults(result)
  }

  const handleTrainStatus = async () => {
    if (!trainNumber.trim()) return
    const result = await getTrainStatus(trainNumber, new Date().toISOString().split("T")[0])
    setTrainStatus(result)
  }

  const handleRouteSearch = async () => {
    if (!fromStation.trim() || !toStation.trim()) return
    const result = await getTrainsBetweenStations(fromStation, toStation)
    setTrainRoutes(result)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400 flex items-center">
              <Search className="h-5 w-5 mr-2" />
              Station Search
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex space-x-2">
              <Input
                placeholder="Enter station name..."
                value={stationQuery}
                onChange={(e) => setStationQuery(e.target.value)}
                className="bg-gray-800 border-gray-700"
              />
              <Button onClick={handleStationSearch} disabled={loading} className="bg-cyan-600 hover:bg-cyan-700">
                {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              </Button>
            </div>

            {searchResults && (
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {searchResults.data?.map((station: any, index: number) => (
                  <div key={index} className="p-2 bg-gray-800 rounded border border-gray-700">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">{station.name}</span>
                      <Badge variant="outline">{station.code}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400 flex items-center">
              <Train className="h-5 w-5 mr-2" />
              Live Train Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex space-x-2">
              <Input
                placeholder="Train number..."
                value={trainNumber}
                onChange={(e) => setTrainNumber(e.target.value)}
                className="bg-gray-800 border-gray-700"
              />
              <Button onClick={handleTrainStatus} disabled={loading} className="bg-cyan-600 hover:bg-cyan-700">
                {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Train className="h-4 w-4" />}
              </Button>
            </div>

            {trainStatus && (
              <div className="space-y-2">
                <div className="p-3 bg-gray-800 rounded border border-gray-700">
                  <h4 className="text-white font-medium">{trainStatus.train_name}</h4>
                  <div className="flex items-center space-x-4 mt-2 text-sm">
                    <div className="flex items-center text-gray-400">
                      <MapPin className="h-4 w-4 mr-1" />
                      {trainStatus.current_station}
                    </div>
                    <div className="flex items-center text-gray-400">
                      <Clock className="h-4 w-4 mr-1" />
                      {trainStatus.delay || "On Time"}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400 flex items-center">
              <MapPin className="h-5 w-5 mr-2" />
              Route Search
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Input
                placeholder="From station code..."
                value={fromStation}
                onChange={(e) => setFromStation(e.target.value)}
                className="bg-gray-800 border-gray-700"
              />
              <Input
                placeholder="To station code..."
                value={toStation}
                onChange={(e) => setToStation(e.target.value)}
                className="bg-gray-800 border-gray-700"
              />
              <Button onClick={handleRouteSearch} disabled={loading} className="w-full bg-cyan-600 hover:bg-cyan-700">
                {loading ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Search className="h-4 w-4 mr-2" />}
                Search Routes
              </Button>
            </div>

            {trainRoutes && (
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {trainRoutes.data?.slice(0, 3).map((train: any, index: number) => (
                  <div key={index} className="p-2 bg-gray-800 rounded border border-gray-700">
                    <div className="flex justify-between items-center">
                      <span className="text-white text-sm font-medium">{train.train_name}</span>
                      <Badge variant="outline">{train.train_number}</Badge>
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      {train.departure_time} - {train.arrival_time}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">API Connection Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-800/50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Connection Status</span>
                <Badge className="bg-green-600 text-green-100">Active</Badge>
              </div>
              <div className="mt-2">
                <div className="text-2xl font-bold text-green-400">98.5%</div>
                <div className="text-sm text-gray-400">Uptime</div>
              </div>
            </div>

            <div className="p-4 bg-gray-800/50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">API Calls Today</span>
                <Badge variant="outline">847/1000</Badge>
              </div>
              <div className="mt-2">
                <div className="text-2xl font-bold text-cyan-400">153</div>
                <div className="text-sm text-gray-400">Remaining</div>
              </div>
            </div>

            <div className="p-4 bg-gray-800/50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Response Time</span>
                <Badge className="bg-green-600 text-green-100">Good</Badge>
              </div>
              <div className="mt-2">
                <div className="text-2xl font-bold text-green-400">245ms</div>
                <div className="text-sm text-gray-400">Average</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {error && (
        <Card className="bg-red-900/20 border-red-800">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 bg-red-400 rounded-full"></div>
              <span className="text-red-400 font-medium">API Error</span>
            </div>
            <p className="text-red-300 text-sm mt-1">{error}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
