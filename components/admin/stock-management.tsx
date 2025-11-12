"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, History, TrendingUp, TrendingDown, Package } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function StockManagement() {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)

  const stockItems = [
    {
      id: "PRD-001",
      name: "Wireless Headphones",
      sku: "WH-BLK-001",
      currentStock: 45,
      minStock: 20,
      maxStock: 100,
      lastUpdated: "2 hours ago",
      status: "Normal",
    },
    {
      id: "PRD-002",
      name: "Smart Watch Pro",
      sku: "SW-SLV-002",
      currentStock: 12,
      minStock: 20,
      maxStock: 50,
      lastUpdated: "5 hours ago",
      status: "Low",
    },
    {
      id: "PRD-003",
      name: "Cotton T-Shirt",
      sku: "CT-BLU-M",
      currentStock: 150,
      minStock: 50,
      maxStock: 200,
      lastUpdated: "1 day ago",
      status: "Normal",
    },
    {
      id: "PRD-004",
      name: "Gaming Mouse",
      sku: "GM-RGB-001",
      currentStock: 0,
      minStock: 10,
      maxStock: 50,
      lastUpdated: "3 days ago",
      status: "Out of Stock",
    },
  ]

  const stockHistory = [
    {
      date: "Nov 8, 2025 10:30 AM",
      type: "In",
      quantity: 50,
      reason: "New shipment",
      user: "Admin",
      reference: "PO-1234",
    },
    {
      date: "Nov 7, 2025 3:45 PM",
      type: "Out",
      quantity: 15,
      reason: "Order fulfillment",
      user: "System",
      reference: "ORD-5678",
    },
    {
      date: "Nov 6, 2025 11:20 AM",
      type: "Out",
      quantity: 8,
      reason: "Order fulfillment",
      user: "System",
      reference: "ORD-5677",
    },
    {
      date: "Nov 5, 2025 9:15 AM",
      type: "In",
      quantity: 25,
      reason: "Restock",
      user: "Admin",
      reference: "PO-1233",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Normal":
        return "bg-green-100 text-green-700"
      case "Low":
        return "bg-orange-100 text-orange-700"
      case "Out of Stock":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Stock Management</h1>
        <p className="text-muted-foreground mt-1">Monitor and update product inventory</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Products</CardTitle>
            <Package className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">2,543</div>
            <p className="text-xs text-muted-foreground mt-1">Across all categories</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Low Stock Items</CardTitle>
            <TrendingDown className="h-5 w-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">23</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-orange-600 font-medium">Needs attention</span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Out of Stock</CardTitle>
            <TrendingUp className="h-5 w-5 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">7</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-red-600 font-medium">Immediate action</span>
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Inventory Levels</CardTitle>
              <CardDescription>Current stock status for all products</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Search products..." className="pl-10 w-64" />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All Products</TabsTrigger>
              <TabsTrigger value="low">Low Stock</TabsTrigger>
              <TabsTrigger value="out">Out of Stock</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Current Stock</TableHead>
                    <TableHead>Min / Max</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stockItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-10 w-10 rounded bg-muted flex items-center justify-center">
                            <Package className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-xs text-muted-foreground">{item.id}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Input type="number" value={item.currentStock} className="w-20 h-8" />
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {item.minStock} / {item.maxStock}
                      </TableCell>
                      <TableCell>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">{item.lastUpdated}</TableCell>
                      <TableCell className="text-right">
                        <Dialog
                          open={isHistoryOpen && selectedProduct === item.id}
                          onOpenChange={(open) => {
                            setIsHistoryOpen(open)
                            if (open) setSelectedProduct(item.id)
                            else setSelectedProduct(null)
                          }}
                        >
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <History className="h-4 w-4 mr-2" />
                              History
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl">
                            <DialogHeader>
                              <DialogTitle>Stock History - {item.name}</DialogTitle>
                              <DialogDescription>Complete stock movement history for this product</DialogDescription>
                            </DialogHeader>
                            <div className="py-4">
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>Date & Time</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Reason</TableHead>
                                    <TableHead>User</TableHead>
                                    <TableHead>Reference</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {stockHistory.map((entry, index) => (
                                    <TableRow key={index}>
                                      <TableCell className="text-sm">{entry.date}</TableCell>
                                      <TableCell>
                                        <span
                                          className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full w-fit ${
                                            entry.type === "In"
                                              ? "bg-green-100 text-green-700"
                                              : "bg-red-100 text-red-700"
                                          }`}
                                        >
                                          {entry.type === "In" ? (
                                            <TrendingUp className="h-3 w-3" />
                                          ) : (
                                            <TrendingDown className="h-3 w-3" />
                                          )}
                                          {entry.type}
                                        </span>
                                      </TableCell>
                                      <TableCell className="font-medium">
                                        {entry.type === "In" ? "+" : "-"}
                                        {entry.quantity}
                                      </TableCell>
                                      <TableCell className="text-sm">{entry.reason}</TableCell>
                                      <TableCell className="text-sm text-muted-foreground">{entry.user}</TableCell>
                                      <TableCell className="font-mono text-xs">{entry.reference}</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="low">
              <div className="text-center py-8 text-muted-foreground">Filter for low stock items</div>
            </TabsContent>
            <TabsContent value="out">
              <div className="text-center py-8 text-muted-foreground">Filter for out of stock items</div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
