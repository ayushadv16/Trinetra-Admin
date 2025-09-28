"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Upload, FileText, CheckCircle, AlertTriangle, X } from "lucide-react"

interface UploadedFile {
  id: string
  name: string
  size: number
  status: "processing" | "success" | "error"
  records: number
  errors: string[]
}

export default function CSVUploader() {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files)
    }
  }, [])

  const handleFiles = (files: FileList) => {
    Array.from(files).forEach((file) => {
      if (file.type === "text/csv" || file.name.endsWith(".csv")) {
        const newFile: UploadedFile = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: file.size,
          status: "processing",
          records: 0,
          errors: [],
        }

        setUploadedFiles((prev) => [...prev, newFile])

        // Simulate file processing
        setTimeout(() => {
          setUploadedFiles((prev) =>
            prev.map((f) =>
              f.id === newFile.id
                ? {
                    ...f,
                    status: Math.random() > 0.3 ? "success" : "error",
                    records: Math.floor(Math.random() * 1000) + 100,
                    errors:
                      Math.random() > 0.3 ? [] : ["Invalid date format in row 45", "Missing station code in row 78"],
                  }
                : f,
            ),
          )
        }, 2000)
      }
    })
  }

  const removeFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle className="text-cyan-400">CSV Data Upload</CardTitle>
          <p className="text-gray-400 text-sm">
            Upload suburban train data in CSV format. Expected columns: train_id, train_name, departure_station,
            arrival_station, departure_time, arrival_time, route_stations, train_type, frequency
          </p>
        </CardHeader>
        <CardContent>
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive ? "border-cyan-400 bg-cyan-400/10" : "border-gray-600 hover:border-gray-500"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">Drop CSV files here or click to browse</h3>
            <p className="text-gray-400 mb-4">Supports CSV files up to 10MB</p>
            <Button
              variant="outline"
              onClick={() => document.getElementById("file-upload")?.click()}
              className="border-cyan-600 text-cyan-400 hover:bg-cyan-600 hover:text-white"
            >
              <FileText className="h-4 w-4 mr-2" />
              Select Files
            </Button>
            <input
              id="file-upload"
              type="file"
              multiple
              accept=".csv"
              onChange={(e) => e.target.files && handleFiles(e.target.files)}
              className="hidden"
            />
          </div>
        </CardContent>
      </Card>

      {uploadedFiles.length > 0 && (
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Uploaded Files</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {uploadedFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-gray-700 rounded">
                      <FileText className="h-6 w-6 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="font-medium text-white">{file.name}</h4>
                      <p className="text-sm text-gray-400">
                        {formatFileSize(file.size)} • {file.records > 0 ? `${file.records} records` : "Processing..."}
                      </p>
                      {file.errors.length > 0 && (
                        <div className="mt-1">
                          {file.errors.map((error, index) => (
                            <p key={index} className="text-xs text-red-400">
                              {error}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {file.status === "processing" && (
                      <Badge variant="outline" className="animate-pulse">
                        Processing
                      </Badge>
                    )}
                    {file.status === "success" && (
                      <Badge className="bg-green-600 text-green-100">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Success
                      </Badge>
                    )}
                    {file.status === "error" && (
                      <Badge variant="destructive">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        Error
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(file.id)}
                      className="text-gray-400 hover:text-red-400"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Data Schema Requirements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">train_id</span>
                <Badge variant="outline">Required</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">train_name</span>
                <Badge variant="outline">Optional</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">departure_station</span>
                <Badge variant="outline">Required</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">arrival_station</span>
                <Badge variant="outline">Required</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">departure_time</span>
                <Badge variant="outline">Required</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">arrival_time</span>
                <Badge variant="outline">Required</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-cyan-400">Upload Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Total Files Uploaded</span>
                <span className="text-white font-medium">{uploadedFiles.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Successful Uploads</span>
                <span className="text-green-400 font-medium">
                  {uploadedFiles.filter((f) => f.status === "success").length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Failed Uploads</span>
                <span className="text-red-400 font-medium">
                  {uploadedFiles.filter((f) => f.status === "error").length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Total Records</span>
                <span className="text-cyan-400 font-medium">
                  {uploadedFiles.reduce((sum, f) => sum + f.records, 0).toLocaleString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
