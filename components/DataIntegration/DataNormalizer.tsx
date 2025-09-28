"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight, Database, Shuffle, CheckCircle, AlertTriangle } from "lucide-react"

const sampleRawData = [
  {
    source: "IRCTC API",
    fields: ["train_number", "train_name", "from_station", "to_station", "departure", "arrival"],
    format: "JSON",
    records: 1250,
  },
  {
    source: "CSV Upload",
    fields: ["train_id", "name", "dep_station", "arr_station", "dep_time", "arr_time"],
    format: "CSV",
    records: 850,
  },
  {
    source: "Signal System",
    fields: ["signal_id", "location", "state", "timestamp", "train_ref"],
    format: "XML",
    records: 3420,
  },
]

const unifiedSchema = {
  train_id: "string",
  train_type: "enum: express|local|freight|suburban",
  departure_station: "string (station_code)",
  departure_station_name: "string",
  destination_station: "string (station_code)",
  destination_station_name: "string",
  departure_time: "ISO_8601_datetime",
  arrival_time: "ISO_8601_datetime",
  route: "array_of_station_objects",
  platform: "string",
  current_status: "enum: on_time|delayed|cancelled|diverted",
  delay_minutes: "number",
  passenger_load: "number (percentage)",
  last_updated: "ISO_8601_datetime",
}

const mappingRules = [
  {
    id: 1,
    source: "IRCTC API",
    sourceField: "train_number",
    targetField: "train_id",
    transformation: "direct_mapping",
    status: "active",
  },
  {
    id: 2,
    source: "IRCTC API",
    sourceField: "departure",
    targetField: "departure_time",
    transformation: "datetime_conversion",
    status: "active",
  },
  {
    id: 3,
    source: "CSV Upload",
    sourceField: "dep_time",
    targetField: "departure_time",
    transformation: "time_format_conversion",
    status: "warning",
  },
  {
    id: 4,
    source: "Signal System",
    sourceField: "timestamp",
    targetField: "last_updated",
    transformation: "xml_to_iso_conversion",
    status: "active",
  },
]

export default function DataNormalizer() {
  const [selectedSource, setSelectedSource] = useState<string>("")
  const [processingStatus, setProcessingStatus] = useState<"idle" | "processing" | "complete">("idle")

  const handleNormalization = () => {
    setProcessingStatus("processing")
    setTimeout(() => {
      setProcessingStatus("complete")
    }, 3000)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Raw Data Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sampleRawData.map((source, index) => (
                <div key={index} className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white">{source.source}</h4>
                    <Badge variant="outline">{source.format}</Badge>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">{source.records.toLocaleString()} records</p>
                  <div className="flex flex-wrap gap-1">
                    {source.fields.map((field, fieldIndex) => (
                      <Badge key={fieldIndex} className="bg-gray-700 text-gray-300 text-xs">
                        {field}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Unified Schema</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {Object.entries(unifiedSchema).map(([field, type]) => (
                <div key={field} className="flex justify-between items-center p-2 bg-gray-800/30 rounded">
                  <span className="text-white font-mono text-sm">{field}</span>
                  <Badge className="bg-cyan-600 text-cyan-100 text-xs">{type}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-cyan-400">Field Mapping Rules</CardTitle>
            <Button variant="outline" size="sm">
              <Shuffle className="h-4 w-4 mr-2" />
              Auto-Map Fields
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mappingRules.map((rule) => (
              <div
                key={rule.id}
                className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700"
              >
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-sm font-medium text-white">{rule.source}</div>
                    <div className="text-xs text-gray-400">{rule.sourceField}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-cyan-400" />
                  <div className="text-center">
                    <div className="text-sm font-medium text-cyan-400">Unified Schema</div>
                    <div className="text-xs text-gray-400">{rule.targetField}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">
                    {rule.transformation}
                  </Badge>
                  {rule.status === "active" && <CheckCircle className="h-4 w-4 text-green-400" />}
                  {rule.status === "warning" && <AlertTriangle className="h-4 w-4 text-yellow-400" />}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Normalization Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Select Data Source</label>
              <Select value={selectedSource} onValueChange={setSelectedSource}>
                <SelectTrigger className="bg-gray-800 border-gray-700">
                  <SelectValue placeholder="Choose data source..." />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="all">All Sources</SelectItem>
                  <SelectItem value="irctc">IRCTC API</SelectItem>
                  <SelectItem value="csv">CSV Upload</SelectItem>
                  <SelectItem value="signals">Signal System</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleNormalization}
              disabled={processingStatus === "processing"}
              className="w-full bg-cyan-600 hover:bg-cyan-700"
            >
              {processingStatus === "processing" ? (
                <>
                  <Database className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Database className="h-4 w-4 mr-2" />
                  Start Normalization
                </>
              )}
            </Button>

            {processingStatus === "complete" && (
              <div className="p-3 bg-green-900/20 border border-green-800 rounded-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 font-medium">Normalization Complete</span>
                </div>
                <p className="text-green-300 text-sm mt-1">Successfully processed 5,520 records into unified schema</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Processing Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Total Records Processed</span>
                <span className="text-white font-medium">5,520</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Successfully Normalized</span>
                <span className="text-green-400 font-medium">5,487 (99.4%)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Transformation Errors</span>
                <span className="text-red-400 font-medium">33 (0.6%)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Processing Time</span>
                <span className="text-cyan-400 font-medium">2.3 seconds</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-4">
                <div className="bg-green-400 h-2 rounded-full" style={{ width: "99.4%" }}></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
