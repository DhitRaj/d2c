"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, Download, FileSpreadsheet, CheckCircle, XCircle, AlertCircle } from "lucide-react"

export function BulkUpload() {
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "error">("idle")

  const uploadResults = [
    { row: 1, product: "Wireless Headphones", status: "success", message: "Successfully imported" },
    { row: 2, product: "Smart Watch Pro", status: "success", message: "Successfully imported" },
    { row: 3, product: "Gaming Mouse", status: "error", message: "Missing required field: price" },
    { row: 4, product: "USB-C Cable", status: "warning", message: "Low stock warning" },
    { row: 5, product: "Phone Case", status: "success", message: "Successfully imported" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Bulk Product Upload</h1>
        <p className="text-muted-foreground mt-1">Upload multiple products at once using CSV or Excel</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Download className="h-5 w-5 text-blue-600" />
              <CardTitle>Download Template</CardTitle>
            </div>
            <CardDescription>Get the CSV template with all required fields</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border rounded-lg bg-muted/50">
              <p className="text-sm font-medium mb-2">Template includes:</p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Product name and description</li>
                <li>Category and subcategory</li>
                <li>Price and stock quantity</li>
                <li>Attributes (T1, T2, T3)</li>
                <li>Variant configurations</li>
              </ul>
            </div>
            <Button className="w-full">
              <FileSpreadsheet className="h-4 w-4 mr-2" />
              Download CSV Template
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-green-600" />
              <CardTitle>Upload Products</CardTitle>
            </div>
            <CardDescription>Upload your completed CSV or Excel file</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
              <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-sm font-medium mb-1">Click to upload or drag and drop</p>
              <p className="text-xs text-muted-foreground">CSV or XLSX files (max 10MB)</p>
            </div>
            <Button className="w-full" disabled={uploadStatus === "uploading"}>
              {uploadStatus === "uploading" ? "Uploading..." : "Upload File"}
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Instructions</CardTitle>
          <CardDescription>Important guidelines for bulk uploads</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex gap-3 items-start">
              <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 text-xs font-bold">
                1
              </div>
              <div>
                <p className="font-medium">Download and fill the template</p>
                <p className="text-sm text-muted-foreground">
                  Use the provided CSV template to ensure proper formatting
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 text-xs font-bold">
                2
              </div>
              <div>
                <p className="font-medium">Required fields</p>
                <p className="text-sm text-muted-foreground">Product name, category, and price are mandatory fields</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 text-xs font-bold">
                3
              </div>
              <div>
                <p className="font-medium">Variants configuration</p>
                <p className="text-sm text-muted-foreground">
                  Use separate rows for each variant or leave empty for single products
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 text-xs font-bold">
                4
              </div>
              <div>
                <p className="font-medium">Review and upload</p>
                <p className="text-sm text-muted-foreground">Check your file for errors before uploading</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {uploadResults.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Upload Results</CardTitle>
            <CardDescription>Review the results of your bulk upload</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {uploadResults.map((result) => (
                <div key={result.row} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {result.status === "success" && <CheckCircle className="h-5 w-5 text-green-600" />}
                    {result.status === "error" && <XCircle className="h-5 w-5 text-red-600" />}
                    {result.status === "warning" && <AlertCircle className="h-5 w-5 text-orange-600" />}
                    <div>
                      <p className="font-medium text-sm">
                        Row {result.row}: {result.product}
                      </p>
                      <p className="text-xs text-muted-foreground">{result.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-muted rounded-lg">
              <p className="text-sm">
                <span className="font-bold text-green-600">3 successful</span>,
                <span className="font-bold text-orange-600 ml-2">1 warning</span>,
                <span className="font-bold text-red-600 ml-2">1 error</span>
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
